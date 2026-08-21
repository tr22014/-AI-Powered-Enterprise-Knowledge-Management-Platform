from pydantic import BaseModel
from datetime import datetime


class CollectionCreate(BaseModel):
    name: str
    description: str | None = None


class CollectionUpdate(BaseModel):
    name: str | None = None
    description: str | None = None


class CollectionOut(BaseModel):
    id: int
    name: str
    description: str | None
    created_at: datetime
    document_count: int = 0

    class Config:
        from_attributes = True