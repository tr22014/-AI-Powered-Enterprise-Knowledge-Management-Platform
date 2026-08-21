from pydantic import BaseModel
from datetime import datetime


class SystemLogOut(BaseModel):
    id: int
    action: str
    detail: str | None = None
    user_id: int | None = None
    user_email: str | None = None
    ip_address: str | None = None
    resource_type: str | None = None
    resource_id: int | None = None
    created_at: datetime

    class Config:
        from_attributes = True


class SystemLogPaginated(BaseModel):
    items: list[SystemLogOut]
    total: int
    page: int
    page_size: int