from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from database.database import SessionLocal
from database.qdrant import client
from app.models.collection import Collection
from rag.embedder import create_embedding

router = APIRouter()


class SearchRequest(BaseModel):
    collection_id: int
    query: str
    top_k: int = 3


@router.post("/search")
def search(request: SearchRequest):
    db = SessionLocal()
    try:
        collection = (
            db.query(Collection)
            .filter(Collection.id == request.collection_id)
            .first()
        )

        if collection is None:
            raise HTTPException(status_code=404, detail="Collection introuvable")

        query_vector = create_embedding(request.query)

        results = client.query_points(
            collection_name=collection.name,
            query=query_vector,
            limit=request.top_k,
        ).points

        return [
            {"score": r.score, "text": r.payload.get("text", "")}
            for r in results
        ]
    finally:
        db.close()