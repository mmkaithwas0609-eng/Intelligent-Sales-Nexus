from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from enum import Enum

class DealStage(str, Enum):
    LEAD = "Lead"
    QUALIFIED = "Qualified"
    DISCOVERY = "Discovery"
    DEMO = "Demo"
    NEGOTIATION = "Negotiation"
    CLOSED_WON = "Closed Won"
    CLOSED_LOST = "Closed Lost"

class Deal(BaseModel):
    id: str
    prospect_id: str
    title: str
    stage: DealStage = DealStage.LEAD
    value: float
    stakeholder: Optional[str] = None
    ai_health_score: int = 50
    next_action: Optional[str] = None
    days_in_stage: int = 0
    status: str = "STEADY"
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True