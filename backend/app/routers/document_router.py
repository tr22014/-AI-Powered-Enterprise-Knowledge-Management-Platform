import os
import shutil
import uuid

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status, BackgroundTasks
from sqlalchemy.orm import Session

from database.database import get_db, SessionLocal
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.document import DocumentOut, DocumentUpdate
from app.services.document_service import DocumentService
from app.services.log_service import LogService
from app.services.ingestion_service import run_ingestion_pipeline
from app.tasks.ingestion_tasks import ingest_document
from app.core.config import settings

def run_ingestion_bg(document_id: int):
    db = SessionLocal()
    try:
        document = DocumentService.get_document(db, document_id)
        if document:
            run_ingestion_pipeline(db, document)
    finally:
        db.close()

router = APIRouter(
    prefix="/documents",
    tags=["Documents"]
)


UPLOAD_DIR = settings.upload_dir
ALLOWED_EXTENSIONS = {
    ".pdf", ".docx", ".xlsx", ".pptx", ".txt", ".md",
    ".png", ".jpg", ".jpeg", ".bmp", ".tiff", ".webp"
}

os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post(
    "/upload",
    response_model=DocumentOut,
    status_code=status.HTTP_201_CREATED
)
def upload_document(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    collection_id: int | None = Form(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    ext = os.path.splitext(file.filename)[1].lower()

    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Format non supporté : {ext}"
        )

    stored_filename = f"{uuid.uuid4().hex}{ext}"
    filepath = os.path.join(UPLOAD_DIR, stored_filename)

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    document = DocumentService.create_document(
        db=db,
        filename=file.filename,
        filepath=filepath,
        file_type=ext.lstrip("."),
        uploaded_by_id=current_user.id,
        collection_id=collection_id,
    )

    from app.services.log_service import LogService
    LogService.create_log(
        db,
        action="DOCUMENT_UPLOADED",
        detail=f"Document '{file.filename}' téléversé par {current_user.email}",
        user_id=current_user.id,
        user_email=current_user.email,
        resource_type="document",
        resource_id=document.id,
    )

    # Tente d'envoyer dans Celery, sinon utilise BackgroundTasks de FastAPI
    try:
        ingest_document.delay(document.id)
    except Exception as c_err:
        print(f"[DocumentRouter] Celery non disponible ({c_err}), passage en BackgroundTasks FastAPI")
        background_tasks.add_task(run_ingestion_bg, document.id)

    return document


@router.post(
    "/{document_id}/reindex",
    response_model=DocumentOut,
    summary="Réindexer un document"
)
def reindex_document(
    document_id: int,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    document = DocumentService.get_document(db, document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document introuvable"
        )

    user_role = str(getattr(current_user.role, 'value', current_user.role))
    if user_role != "admin" and document.uploaded_by_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès refusé"
        )

    try:
        ingest_document.delay(document.id)
    except Exception:
        background_tasks.add_task(run_ingestion_bg, document.id)

    return document



@router.get(
    "/",
    response_model=list[DocumentOut],
    summary="Lister les documents"
)
def list_documents(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user_role = str(getattr(current_user.role, 'value', current_user.role))
    if user_role == "admin":
        return DocumentService.list_documents(db)

    return DocumentService.list_documents_by_user(db, current_user.id)


@router.get(
    "/{document_id}",
    response_model=DocumentOut,
    summary="Afficher un document"
)
def get_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    document = DocumentService.get_document(db, document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document introuvable"
        )

    user_role = str(getattr(current_user.role, 'value', current_user.role))
    if user_role != "admin" and document.uploaded_by_id != current_user.id:
        from app.models.user import User, RoleEnum
        doc_uploader = db.query(User).filter(User.id == document.uploaded_by_id).first()
        uploader_role = str(getattr(doc_uploader.role, 'value', doc_uploader.role)) if doc_uploader else None
        if uploader_role != "admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Accès refusé"
            )

    return document


@router.put(
    "/{document_id}",
    response_model=DocumentOut,
    summary="Modifier un document"
)
def update_document(
    document_id: int,
    document_update: DocumentUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    document = DocumentService.get_document(db, document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document introuvable"
        )

    user_role = str(getattr(current_user.role, 'value', current_user.role))
    if user_role != "admin" and document.uploaded_by_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès refusé"
        )

    return DocumentService.update_document(db, document, document_update)


@router.delete(
    "/{document_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Supprimer un document"
)
def delete_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    document = DocumentService.get_document(db, document_id)

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document introuvable"
        )

    user_role = str(getattr(current_user.role, 'value', current_user.role))
    if user_role != "admin" and document.uploaded_by_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès refusé"
        )

    # Nettoyage des points Qdrant
    try:
        from database.qdrant import client, ensure_collection
        from qdrant_client import models
        collection_name = (
            document.collection.name
            if (hasattr(document, "collection") and document.collection and document.collection.name)
            else "knowledge_base"
        )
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
        print(f"[DeleteDocument] Notice Qdrant: {q_err}")

    # Nettoyage du fichier disque
    if document.filepath and os.path.exists(document.filepath):
        try:
            os.remove(document.filepath)
        except Exception as f_err:
            print(f"[DeleteDocument] Notice Fichier: {f_err}")

    filename_saved = document.filename
    doc_id_saved = document.id

    DocumentService.delete_document(db, document)

    LogService.create_log(
        db,
        action="DOCUMENT_DELETED",
        detail=f"Document '{filename_saved}' (ID: {doc_id_saved}) supprimé par {current_user.email}",
        user_id=current_user.id,
        user_email=current_user.email,
        resource_type="document",
        resource_id=doc_id_saved,
    )

    return None


from fastapi.security import OAuth2PasswordBearer
from fastapi import Query
from fastapi.responses import FileResponse
from app.services.auth_service import AuthService
from app.services.user_service import UserService

oauth2_scheme_optional = OAuth2PasswordBearer(tokenUrl="/auth/login", auto_error=False)

def get_user_from_header_or_query(
    token_header: str = Depends(oauth2_scheme_optional),
    token_query: str = Query(None, alias="token"),
    db: Session = Depends(get_db)
) -> User:
    token = token_header or token_query
    if not token:
        raise HTTPException(status_code=401, detail="Token manquant")
    try:
        payload = AuthService.decode_token(token)
        user_id = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Token invalide")
    except Exception:
        raise HTTPException(status_code=401, detail="Token invalide")
    user = UserService.get_user(db, int(user_id))
    if user is None:
        raise HTTPException(status_code=401, detail="Utilisateur introuvable")
    return user


@router.get("/{document_id}/download", summary="Télécharger ou visionner en ligne le fichier d'un document")
def download_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_user_from_header_or_query),
):
    document = DocumentService.get_document(db, document_id)
    if document is None:
        raise HTTPException(status_code=404, detail="Document introuvable")

    user_role = str(getattr(current_user.role, 'value', current_user.role))
    if user_role != "admin" and document.uploaded_by_id != current_user.id:
        from app.models.user import User
        doc_uploader = db.query(User).filter(User.id == document.uploaded_by_id).first()
        uploader_role = str(getattr(doc_uploader.role, 'value', doc_uploader.role)) if doc_uploader else None
        if uploader_role != "admin":
            raise HTTPException(status_code=403, detail="Accès refusé")

    if not document.filepath or not os.path.exists(document.filepath):
        raise HTTPException(status_code=404, detail="Fichier physique introuvable sur le serveur")

    media_type = "application/pdf" if document.file_type == "pdf" else "application/octet-stream"
    
    return FileResponse(
        path=document.filepath,
        filename=document.filename,
        media_type=media_type
    )