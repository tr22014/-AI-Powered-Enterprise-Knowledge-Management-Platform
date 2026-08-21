from sqlalchemy.orm import Session

from app.models.system_log import SystemLog


class LogService:

    @staticmethod
    def create_log(
        db: Session,
        action: str,
        detail: str | None = None,
        user_id: int | None = None,
        user_email: str | None = None,
        ip_address: str | None = None,
        resource_type: str | None = None,
        resource_id: int | None = None,
    ) -> SystemLog | None:
        """
        Crée un nouveau log système d'audit en toute sécurité.
        """
        try:
            db_log = SystemLog(
                action=action,
                detail=detail,
                user_id=user_id,
                user_email=user_email,
                ip_address=ip_address,
                resource_type=resource_type,
                resource_id=resource_id,
            )

            db.add(db_log)
            db.commit()
            db.refresh(db_log)
            return db_log
        except Exception as err:
            print(f"[LogService] Notice journalisation : {err}")
            db.rollback()
            return None

    @staticmethod
    def get_log(
        db: Session,
        log_id: int
    ) -> SystemLog | None:
        return (
            db.query(SystemLog)
            .filter(SystemLog.id == log_id)
            .first()
        )

    @staticmethod
    def list_logs(
        db: Session,
        search: str | None = None
    ) -> list[SystemLog]:
        query = db.query(SystemLog)
        if search and search.strip():
            term = f"%{search.strip()}%"
            query = query.filter(
                (SystemLog.action.ilike(term)) |
                (SystemLog.detail.ilike(term)) |
                (SystemLog.user_email.ilike(term))
            )
        return query.order_by(SystemLog.created_at.desc()).all()

    @staticmethod
    def list_logs_paginated(
        db: Session,
        search: str | None = None,
        page: int = 1,
        page_size: int = 50
    ) -> tuple[list[SystemLog], int]:
        query = db.query(SystemLog)
        if search and search.strip():
            term = f"%{search.strip()}%"
            query = query.filter(
                (SystemLog.action.ilike(term)) |
                (SystemLog.detail.ilike(term)) |
                (SystemLog.user_email.ilike(term))
            )
        total = query.count()
        offset = max(0, (page - 1) * page_size)
        items = query.order_by(SystemLog.created_at.desc()).offset(offset).limit(page_size).all()
        return items, total

    @staticmethod
    def list_user_logs(
        db: Session,
        user_id: int
    ) -> list[SystemLog]:
        return (
            db.query(SystemLog)
            .filter(SystemLog.user_id == user_id)
            .order_by(SystemLog.created_at.desc())
            .all()
        )

    @staticmethod
    def delete_log(
        db: Session,
        log: SystemLog
    ) -> None:
        db.delete(log)
        db.commit()

    @staticmethod
    def count_logs(
        db: Session
    ) -> int:
        return db.query(SystemLog).count()