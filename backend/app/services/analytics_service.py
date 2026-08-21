from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.message import Message, MessageRole
from app.models.source import Source
from app.models.document import Document, DocumentStatus
from app.models.collection import Collection


class AnalyticsService:

    # ======================================================
    # Documents les plus consultés (les plus cités en sources)
    # ======================================================

    @staticmethod
    def most_consulted_documents(
        db: Session,
        limit: int = 10
    ) -> list[dict]:

        results = (
            db.query(
                Document.id,
                Document.filename,
                func.count(Source.id).label("citation_count")
            )
            .join(Source, Source.document_id == Document.id)
            .group_by(Document.id, Document.filename)
            .order_by(func.count(Source.id).desc())
            .limit(limit)
            .all()
        )

        return [
            {
                "document_id": row.id,
                "filename": row.filename,
                "citation_count": row.citation_count
            }
            for row in results
        ]


    # ======================================================
    # Questions les plus fréquentes
    # ======================================================

    @staticmethod
    def most_frequent_questions(
        db: Session,
        limit: int = 10
    ) -> list[dict]:

        results = (
            db.query(
                func.lower(func.trim(Message.content)).label("question"),
                func.count(Message.id).label("occurrences")
            )
            .filter(Message.role == MessageRole.user)
            .group_by(func.lower(func.trim(Message.content)))
            .order_by(func.count(Message.id).desc())
            .limit(limit)
            .all()
        )

        return [
            {
                "question": row.question,
                "occurrences": row.occurrences
            }
            for row in results
        ]


    # ======================================================
    # Questions sans réponse (la métrique la plus précieuse)
    # ======================================================

    @staticmethod
    def unanswered_questions(
        db: Session,
        limit: int = 50
    ) -> list[dict]:

        unanswered_assistant_msgs = (
            db.query(Message)
            .filter(
                Message.role == MessageRole.assistant,
                Message.is_answered == False,  # noqa: E712
            )
            .order_by(Message.created_at.desc())
            .limit(limit)
            .all()
        )

        results = []

        for assistant_msg in unanswered_assistant_msgs:

            # La question correspondante = le message user précédent
            # dans la même conversation, juste avant celui-ci.
            user_msg = (
                db.query(Message)
                .filter(
                    Message.conversation_id == assistant_msg.conversation_id,
                    Message.role == MessageRole.user,
                    Message.created_at < assistant_msg.created_at,
                )
                .order_by(Message.created_at.desc())
                .first()
            )

            results.append(
                {
                    "question": user_msg.content if user_msg else None,
                    "conversation_id": assistant_msg.conversation_id,
                    "asked_at": user_msg.created_at if user_msg else assistant_msg.created_at,
                }
            )

        return results


    # ======================================================
    # Couverture de connaissances par collection
    # ======================================================

    @staticmethod
    def coverage_by_collection(
        db: Session
    ) -> list[dict]:

        collections = db.query(Collection).all()

        results = []

        for collection in collections:

            total_documents = (
                db.query(Document)
                .filter(
                    Document.collection_id == collection.id,
                    Document.status == DocumentStatus.indexed,
                )
                .count()
            )

            cited_documents = (
                db.query(Document.id)
                .join(Source, Source.document_id == Document.id)
                .filter(Document.collection_id == collection.id)
                .distinct()
                .count()
            )

            coverage_percent = (
                round((cited_documents / total_documents) * 100, 1)
                if total_documents > 0
                else 0.0
            )

            results.append(
                {
                    "collection_id": collection.id,
                    "collection_name": collection.name,
                    "total_documents": total_documents,
                    "cited_documents": cited_documents,
                    "coverage_percent": coverage_percent,
                }
            )

        return results


    # ======================================================
    # Statistiques de réponse IA (latence, confiance)
    # ======================================================

    @staticmethod
    def response_stats(
        db: Session
    ) -> dict:

        assistant_messages = (
            db.query(Message)
            .filter(Message.role == MessageRole.assistant)
        )

        total = assistant_messages.count()

        avg_latency = (
            db.query(func.avg(Message.response_time_ms))
            .filter(Message.role == MessageRole.assistant)
            .scalar()
        )

        answered_count = assistant_messages.filter(
            Message.is_answered == True  # noqa: E712
        ).count()

        unanswered_count = total - answered_count

        confidence_distribution = (
            db.query(
                Message.confidence,
                func.count(Message.id)
            )
            .filter(Message.role == MessageRole.assistant)
            .group_by(Message.confidence)
            .all()
        )

        return {
            "total_responses": total,
            "answered_count": answered_count,
            "unanswered_count": unanswered_count,
            "answer_rate_percent": (
                round((answered_count / total) * 100, 1) if total > 0 else 0.0
            ),
            "average_latency_ms": (
                round(avg_latency, 0) if avg_latency is not None else None
            ),
            "confidence_distribution": {
                (conf or "N/A"): count
                for conf, count in confidence_distribution
            },
        }