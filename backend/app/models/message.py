from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Enum, Boolean, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database.database import Base
import enum


class MessageRole(str, enum.Enum):
    user = "user"
    assistant = "assistant"


class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True)
    conversation_id = Column(Integer, ForeignKey("conversations.id"))

    role = Column(Enum(MessageRole))
    content = Column(String)

    is_answered = Column(Boolean, default=True)
    confidence = Column(Float)
    response_time_ms = Column(Integer)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # ===== AJOUTER CES DEUX LIGNES =====
    conversation = relationship(
        "Conversation",
        back_populates="messages"
    )

    sources = relationship(
        "Source",
        back_populates="message"
    )