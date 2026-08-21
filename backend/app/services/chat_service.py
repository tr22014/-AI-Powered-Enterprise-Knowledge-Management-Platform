import time

from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.collection import Collection
from app.models.message import Message, MessageRole
from app.models.source import Source
from app.services.rag_service import RagService

rag_service = RagService()


class ChatService:

    @staticmethod
    def ask(
        db: Session,
        conversation_id: int,
        collection_id: int,
        question: str,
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

        messages = (
            db.query(Message)
            .filter(Message.conversation_id == conversation_id)
            .order_by(Message.created_at)
            .all()
        )

        history = [
            {"role": str(getattr(m.role, 'value', m.role)), "content": m.content}
            for m in messages
        ]

        user_message = Message(
            conversation_id=conversation_id,
            role=MessageRole.user,
            content=question,
        )

        db.add(user_message)
        db.commit()

        start_time = time.perf_counter()

        try:
            response = rag_service.ask(
                question=question,
                collection_name=collection.name,
                history=history,
            )
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Erreur RAG : {str(e)}"
            )

        elapsed_ms = int((time.perf_counter() - start_time) * 1000)

        assistant_message = Message(
            conversation_id=conversation_id,
            role=MessageRole.assistant,
            content=response["answer"],
            is_answered=response.get("is_answered"),
            confidence=response.get("confidence"),
            response_time_ms=elapsed_ms,
        )

        db.add(assistant_message)
        db.commit()
        db.refresh(assistant_message)

        for src in response.get("sources", []):
            db.add(
                Source(
                    message_id=assistant_message.id,
                    document_id=src["document_id"],
                    chunk_text=src.get("text"),
                    page_number=src.get("page"),
                    relevance_score=src.get("score"),
                )
            )

        db.commit()

        response["response_time_ms"] = elapsed_ms

        return response