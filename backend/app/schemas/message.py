from datetime import datetime
from pydantic import BaseModel
from app.models.message import MessageRole


class SourceOut(BaseModel):
    id: int
    document_id: int
    chunk_text: str | None = None
    page_number: int | None = None
    relevance_score: float | None = None
    filename: str | None = None

    class Config:
        from_attributes = True


class MessageOut(BaseModel):
    id: int
    conversation_id: int
    role: MessageRole
    content: str
    is_answered: bool | None = None
    confidence: float | None = None
    response_time_ms: int | None = None
    created_at: datetime
    sources: list[SourceOut] = []

    class Config:
        from_attributes = True