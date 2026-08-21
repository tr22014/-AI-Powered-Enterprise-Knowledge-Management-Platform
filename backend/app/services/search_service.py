from sqlalchemy.orm import Session
from fastapi import HTTPException

from database.qdrant import client
from app.models.collection import Collection
from rag.embedder import create_embedding


class SearchService:

    @staticmethod
    def search(
        db: Session,
        collection_id: int,
        query: str,
        top_k: int = 3,
    ):

        collection = (
            db.query(Collection)
            .filter(Collection.id == collection_id)
            .first()
        )

        if collection is None:
            raise HTTPException(
                status_code=404,
                detail="Collection introuvable"
            )

        query_vector = create_embedding(query)

        results = client.query_points(
            collection_name=collection.name,
            query=query_vector,
            limit=top_k,
        ).points

        return [
            {"score": r.score, "text": r.payload.get("text", "")}
            for r in results
        ]