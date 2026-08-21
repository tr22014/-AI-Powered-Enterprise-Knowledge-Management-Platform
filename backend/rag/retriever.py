import time
from qdrant_client.models import Filter

from database.qdrant import client, ensure_collection
from rag.embedder import create_embedding
from rag.keyword_search import keyword_search
from rag.reranker import rerank
from app.core.config import settings


class Retriever:

    def __init__(self):
        self.client = client

    def _get_all_collection_names(self) -> list[str]:
        """Liste tous les noms de collections Qdrant existantes."""
        try:
            collections = self.client.get_collections().collections
            return [c.name for c in collections]
        except Exception as e:
            print(f"[Retriever] Erreur récupération collections: {e}")
            return []

    def retrieve_with_perf(
        self,
        question: str,
        collection_name: str | None = "knowledge_base",
        retrieval_top_k: int | None = None,
        rerank_top_k: int | None = None,
        query_filter: Filter | None = None,
    ) -> tuple[list[dict], dict]:
        """
        Effectue la recherche hybride (Qdrant + Keyword) -> Reranking CrossEncoder -> Selection Top 3.
        Si collection_name est None, cherche dans TOUTES les collections Qdrant existantes.
        Retourne (top_chunks, perf_timings).
        """
        retrieval_limit = retrieval_top_k or getattr(settings, "retrieval_top_k", 10)
        final_limit = rerank_top_k or getattr(settings, "rerank_top_k", 3)

        timings = {}

        t_embed_start = time.perf_counter()
        query_vector = create_embedding(question)
        t_embed_end = time.perf_counter()
        timings["embedding_ms"] = round((t_embed_end - t_embed_start) * 1000, 2)

        t_search_start = time.perf_counter()

        # Détermine la/les collection(s) à interroger
        if collection_name is None:
            target_collections = self._get_all_collection_names()
            print(f"[Retriever] Recherche globale sur {len(target_collections)} collections: {target_collections}")
        else:
            if not self.client.collection_exists(collection_name):
                ensure_collection(collection_name)
            target_collections = [collection_name]

        # 2. Recherche vectorielle (Dense Search) sur chaque collection ciblée
        vector_chunks = []
        for col_name in target_collections:
            try:
                vector_results = self.client.query_points(
                    collection_name=col_name,
                    query=query_vector,
                    limit=retrieval_limit,
                    query_filter=query_filter,
                ).points
            except Exception as q_err:
                print(f"[Retriever] Erreur Qdrant query_points sur '{col_name}': {q_err}")
                vector_results = []

            for result in vector_results:
                chunk_id = result.payload.get("chunk_id") if result.payload else None
                vector_chunks.append(
                    {
                        "chunk_id": chunk_id if chunk_id is not None else result.id,
                        "score": float(result.score),
                        "text": result.payload.get("text", "") if result.payload else "",
                        "document_id": result.payload.get("document_id") if result.payload else None,
                        "page": result.payload.get("page", 1) if result.payload else 1,
                        "source": "vector",
                        "collection": col_name,
                    }
                )

        # Si recherche multi-collections, garde uniquement les meilleurs candidats globaux
        # avant le merge (évite d'empiler 10 x N collections dans le rerank)
        if collection_name is None:
            vector_chunks.sort(key=lambda x: x.get("score", 0), reverse=True)
            vector_chunks = vector_chunks[:retrieval_limit]

        # 3. Recherche lexicale (reste globale, PostgreSQL, non filtrée par collection)
        keyword_chunks = keyword_search(
            question,
            limit=retrieval_limit * 4,
        )
        for chunk in keyword_chunks:
            chunk["source"] = "keyword"

        # 4. Fusion (Hybrid Search) par chunk_id
        merged = {}
        for chunk in vector_chunks:
            cid = str(chunk["chunk_id"])
            merged[cid] = chunk

        for chunk in keyword_chunks:
            cid = str(chunk["chunk_id"])
            if cid in merged:
                merged[cid]["source"] = "hybrid"
                merged[cid]["score"] = max(merged[cid]["score"], chunk.get("score", 0)) * 1.2
            else:
                merged[cid] = chunk

        candidates = list(merged.values())
        # Trier par score décroissant pour conserver les meilleurs candidats hybrides (vecteur et mot-clé)
        candidates.sort(key=lambda x: x.get("score", 0), reverse=True)
        candidates = candidates[:retrieval_limit * 2]

        t_search_end = time.perf_counter()
        timings["search_ms"] = round((t_search_end - t_search_start) * 1000, 2)

        if not candidates:
            timings["rerank_ms"] = 0.0
            return [], timings

        t_rerank_start = time.perf_counter()
        try:
            ranked = rerank(question, candidates)
        except Exception as r_err:
            print(f"[Retriever] Erreur Reranking: {r_err}")
            candidates.sort(key=lambda x: x.get("score", 0), reverse=True)
            ranked = candidates
        t_rerank_end = time.perf_counter()
        timings["rerank_ms"] = round((t_rerank_end - t_rerank_start) * 1000, 2)

        top_chunks = ranked[:final_limit]
        return top_chunks, timings

    def retrieve(
        self,
        question: str,
        collection_name: str | None = "knowledge_base",
        limit: int | None = None,
        **kwargs,
    ) -> list[dict]:
        """Wrapper de compatibilité pour les tests appelant encore .retrieve()."""
        chunks, _ = self.retrieve_with_perf(
            question=question,
            collection_name=collection_name,
            rerank_top_k=limit,
        )
        return chunks

    def build_context(self, chunks: list[dict], doc_map: dict = None) -> str:
        context = []
        for i, chunk in enumerate(chunks, 1):
            doc_id = chunk.get("document_id", "Inconnu")
            doc_name = doc_map.get(doc_id) if doc_map else None
            if not doc_name:
                doc_name = f"Document #{doc_id}"
            page_num = chunk.get("page", 1)
            text_content = chunk.get("text", "")
            context.append(f"[Source {i}: {doc_name} (Page {page_num})]\n{text_content}")
        return "\n\n".join(context)