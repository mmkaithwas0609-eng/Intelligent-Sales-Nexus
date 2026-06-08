from pydantic import BaseModel
from datetime import datetime
from enum import Enum

class MemoryType(str, Enum):
    OBJECTION = "objection"
    STAKEHOLDER = "stakeholder"
    COMPETITOR = "competitor"
    BUDGET = "budget"
    BUYING_SIGNAL = "buying_signal"
    COMM_STYLE = "comm_style"
    FOLLOW_UP = "follow_up"
    STAGE_CHANGE = "stage_change"
    RISK_DETECTION = "risk_detection"

class MemoryCreate(BaseModel):
    prospect_id: str
    type: MemoryType
    title: str
    content: str
    importance: int = 5

class Memory(BaseModel):
    id: str
    prospect_id: str
    type: MemoryType
    title: str
    content: str
    importance: int
    created_at: datetime

    class Config:
        from_attributes = True