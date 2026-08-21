# backend/app/services/ingestion_service.py
import uuid

from sqlalchemy.orm import Session
from qdrant_client import models
from qdrant_client.models import PointStruct

from app.models.document import Document, DocumentStatus
from app.models.chunk import Chunk
from app.services.document_service import DocumentService
from rag.extractor import extract_document_pages, is_scanned_pdf, ExtractionError
from rag.chunker import chunk_pages
from rag.embedder import create_embedding, create_embeddings_batch
from database.qdrant import client, ensure_collection


class IngestionError(Exception):
    pass


def run_ingestion_pipeline(db: Session, document: Document) -> None:
    """
    Pipeline complet : réindexation / nettoyage -> extraction -> chunking -> stockage DB SQL -> embeddings -> Qdrant.
    Appelé lors de l'upload ou de la réindexation.
    """
    try:
        doc_id = document.id
        db.expire_all()
        document = db.query(Document).filter(Document.id == doc_id).first()
        if not document:
            return
        DocumentService.update_status(db, document, DocumentStatus.processing)

        collection_name = (
            document.collection.name
            if (hasattr(document, "collection") and document.collection and document.collection.name)
            else "knowledge_base"
        )

        # 0. Nettoyage pour réindexation (Qdrant & Postgres)
        try:
            ensure_collection(collection_name)
            client.delete(
                collection_name=collection_name,
                points_selector=models.FilterSelector(
                    filter=models.Filter(
                        must=[
                            models.FieldCondition(
                                key="document_id",
                                match=models.MatchValue(value=document.id),
                            )
                        ]
                    )
                ),
            )
        except Exception as q_err:
            print(f"[Ingestion] Avertissement suppression points Qdrant : {q_err}")

        # Nettoyage des anciens chunks SQL pour ce document
        db.query(Chunk).filter(Chunk.document_id == document.id).delete(synchronize_session=False)
        db.commit()


        # 1. Extraction (PDF, TXT, MD, DOCX, etc.)
        pages = extract_document_pages(document.filepath, document_id=document.id, file_type=document.file_type)

        if not pages:
            raise IngestionError("PDF scanné sans texte utilisable (OCR requis)")


        # 2. Chunking
        chunks = chunk_pages(pages)
        if not chunks:
            raise IngestionError("Aucun chunk généré à partir du document")

        # 3. Sauvegarde des chunks dans la base de données SQL (table 'chunks')
        db_chunks = []
        for idx, chunk_data in enumerate(chunks):
            chunk_obj = Chunk(
                document_id=document.id,
                content=chunk_data["text"],
                page_number=chunk_data.get("page_number", 1),
                chunk_index=idx,
            )
            db.add(chunk_obj)
            db_chunks.append(chunk_obj)

        db.commit()

        # Rafraîchir pour obtenir les identifiants SQL générés (chunk.id)
        for chunk_obj in db_chunks:
            db.refresh(chunk_obj)

        # 4. Embeddings par lot (batch) + upsert Qdrant
        chunk_contents = [chunk_obj.content for chunk_obj in db_chunks]
        vectors = create_embeddings_batch(chunk_contents, batch_size=32)

        points = []
        for chunk_obj, vector in zip(db_chunks, vectors):
            point_id = str(uuid.uuid5(
                uuid.NAMESPACE_OID,
                f"chunk-{chunk_obj.id}"
            ))
            points.append(PointStruct(
                id=point_id,
                vector=vector,
                payload={
                    "chunk_id": chunk_obj.id,
                    "document_id": document.id,
                    "page": chunk_obj.page_number,
                    "chunk_index": chunk_obj.chunk_index,
                    "text": chunk_obj.content,
                }
            ))

        client.upsert(collection_name=collection_name, points=points)

        # 5. Mise à jour du statut en base
        DocumentService.update_chunk_count(db, document, len(db_chunks))
        DocumentService.mark_as_indexed(db, document)

        print(f"[Ingestion] Document {document.id} ({document.filename}) indexé avec succès ({len(db_chunks)} chunks).")

    except (ExtractionError, IngestionError) as e:
        db.rollback()
        DocumentService.update_status(db, document, DocumentStatus.failed)
        print(f"[Ingestion] Échec document {document.id}: {e}")
    except Exception as e:
        db.rollback()
        DocumentService.update_status(db, document, DocumentStatus.failed)
        print(f"[Ingestion] Erreur inattendue document {document.id}: {e}")