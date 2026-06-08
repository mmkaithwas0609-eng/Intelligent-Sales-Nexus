from pydantic import BaseModel
from typing import Optional
from datetime import datetime
import uuid

class ProspectCreate(BaseModel):
    name: str
    title: str
    company: str
    email: Optional[str] = None
    avatar_url: Optional[str] = None
    deal_value: Optional[float] = None

class Prospect(BaseModel):
    id: str
    name: str
    title: str
    company: str
    email: Optional[str] = None
    avatar_url: Optional[str] = None
    opportunity_score: int = 50
    deal_value: Optional[float] = None
    confidence: str = "MEDIUM"
    decision_maker: bool = False
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True