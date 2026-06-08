from typing import Dict, List

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from agent.agent import run_agent
from db.store import get_db

router = APIRouter(prefix="/api", tags=["chat"])


class ChatRequest(BaseModel):
    prospect_id: str
    message: str


class ChatResponse(BaseModel):
    reply: str
    model_used: str
    cost: float
    latency_ms: int
    memories_recalled: List[Dict]
    new_memories: List[Dict]
    deal_stage: str
    opportunity_score: int
    follow_up_suggestion: str
    routing_rationale: str
    complexity_score: int


@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest, db: Session = Depends(get_db)):
    result = await run_agent(db, request.prospect_id, request.message)
    return ChatResponse(**result)
