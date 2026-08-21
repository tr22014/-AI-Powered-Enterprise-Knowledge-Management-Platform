from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate, UserUpdate


class UserService:

    @staticmethod
    def create_user(
        db: Session,
        user: UserCreate,
        hashed_password: str
    ) -> User:
    
        db_user = User(
            email=user.email,
            hashed_password=hashed_password,
            full_name=user.full_name
        )

        db.add(db_user)
        db.commit()
        db.refresh(db_user)

        return db_user

    @staticmethod
    def get_user(
        db: Session,
        user_id: int
    ) -> User | None:

        return (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )

    @staticmethod
    def get_user_by_email(
        db: Session,
        email: str
    ) -> User | None:


        return (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

    @staticmethod
    def list_users(
        db: Session
    ) -> list[User]:


        return (
            db.query(User)
            .order_by(User.created_at.desc())
            .all()
        )

    @staticmethod
    def update_user(
        db: Session,
        user: User,
        user_update: UserUpdate
    ) -> User:

        if user_update.full_name is not None:
            user.full_name = user_update.full_name

        if user_update.email is not None and user_update.email != user.email:
            existing = db.query(User).filter(User.email == user_update.email, User.id != user.id).first()
            if existing:
                from fastapi import HTTPException, status
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Cet email est déjà utilisé par un autre compte."
                )
            user.email = user_update.email

        if user_update.password:
            from app.services.auth_service import AuthService
            user.hashed_password = AuthService.hash_password(user_update.password)


        if user_update.role is not None:
            user.role = user_update.role

        if user_update.is_active is not None:
            user.is_active = user_update.is_active

        db.commit()
        db.refresh(user)

        return user


    @staticmethod
    def delete_user(
        db: Session,
        user: User
    ) -> None:
        from app.models.conversation import Conversation
        from app.models.message import Message
        from app.models.source import Source
        from app.models.document import Document
        from app.models.system_log import SystemLog
        from app.services.document_service import DocumentService


        try:
            # 1. Supprimer les conversations et messages de l'utilisateur
            user_convs = db.query(Conversation).filter(Conversation.user_id == user.id).all()
            for conv in user_convs:
                messages = db.query(Message).filter(Message.conversation_id == conv.id).all()
                for msg in messages:
                    db.query(Source).filter(Source.message_id == msg.id).delete(synchronize_session=False)
                db.query(Message).filter(Message.conversation_id == conv.id).delete(synchronize_session=False)
                db.delete(conv)

            # 2. Supprimer les documents téléversés par l'utilisateur
            user_docs = db.query(Document).filter(Document.uploaded_by_id == user.id).all()
            for doc in user_docs:
                DocumentService.delete_document(db, doc)

            # 3. Supprimer les logs d'audit et les tokens associés
            db.query(SystemLog).filter(SystemLog.user_id == user.id).delete(synchronize_session=False)

            try:
                from app.models.refresh_token import RefreshToken
                db.query(RefreshToken).filter(RefreshToken.user_id == user.id).delete(synchronize_session=False)
            except Exception:
                pass

            db.commit()
        except Exception as err:
            print(f"[UserService] Notice nettoyage utilisateur: {err}")
            db.rollback()

        db.delete(user)
        db.commit()
    @staticmethod
    def email_exists(db: Session, email: str) -> bool:
        return (
        db.query(User)
        .filter(User.email == email)
        .first()
        is not None
    )

    @staticmethod
    def count_users(db: Session) -> int:
         return db.query(User).count()