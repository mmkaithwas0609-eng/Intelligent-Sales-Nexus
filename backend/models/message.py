from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from enum import Enum

class MessageRole(str, Enum):
    USER = "user"
    ASSISTANT = "assistant"

class Message(BaseModel):
    id: str
    prospect_id: str
    role: MessageRole
    content: str
    model_used: Optional[str] = None
    cost: Optional[float] = None
    latency_ms: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True