from fastapi import APIRouter, HTTPException
from datetime import datetime

router = APIRouter(prefix="/api/prospects", tags=["prospects"])

MOCK_PROSPECTS = [
    {
        "id": "prospect-001",
        "name": "Sarah Chen",
        "title": "VP Infrastructure",
        "company": "AcmeCorp",
        "email": "sarah@acmecorp.com",
        "avatar_url": None,
        "opportunity_score": 88,
        "deal_value": 240000.0,
        "confidence": "HIGH",
        "decision_maker": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
    },
    {
        "id": "prospect-002",
        "name": "David Miller",
        "title": "VP Product",
        "company": "Nexus Systems",
        "email": "david@nexussystems.com",
        "avatar_url": None,
        "opportunity_score": 64,
        "deal_value": 1240000.0,
        "confidence": "MEDIUM",
        "decision_maker": False,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
    },
    {
        "id": "prospect-003",
        "name": "Elena Rodriguez",
        "title": "CTO",
        "company": "Zion Cloud",
        "email": "elena@zioncloud.com",
        "avatar_url": None,
        "opportunity_score": 52,
        "deal_value": 450000.0,
        "confidence": "LOW",
        "decision_maker": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
    },
]

@router.get("/", response_model=list)
async def get_prospects():
    return MOCK_PROSPECTS

@router.get("/{prospect_id}", response_model=dict)
async def get_prospect(prospect_id: str):
    for p in MOCK_PROSPECTS:
        if p["id"] == prospect_id:
            return p
    raise HTTPException(status_code=404, detail="Prospect not found")
