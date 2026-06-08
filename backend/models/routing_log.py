from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from enum import Enum

class ComplexityLevel(str, Enum):
    LOW = "Low (Syntactic)"
    MID = "Mid (Logical)"
    CRITICAL = "Critical (Creative)"

class RoutingLog(BaseModel):
    id: str
    prospect_id: Optional[str] = None
    complexity: ComplexityLevel
    model_chosen: str
    latency_ms: int
    cost: float
    rationale: str
    created_at: datetime

    class Config:
        from_attributes = True