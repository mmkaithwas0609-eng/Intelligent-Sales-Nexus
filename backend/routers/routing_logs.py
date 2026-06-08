from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from db.store import get_db
from db.tables import RoutingLogTable
from datetime import datetime
import uuid

router = APIRouter(prefix="/api/routing-logs", tags=["routing"])

# Keep mock logs as fallback seed data
MOCK_ROUTING_LOGS = [
    {
        "id": "log-001",
        "prospect_id": None,
        "complexity": "Low (Syntactic)",
        "model_chosen": "llama-3.1-8b-instant",
        "latency_ms": 142,
        "cost": 0.0002,
        "rationale": "Routine intent: greeting/setup. Sub-10B parameter sufficient.",
        "created_at": "2024-10-14T14:24:02"
    },
    {
        "id": "log-002",
        "prospect_id": None,
        "complexity": "Mid (Logical)",
        "model_chosen": "Qwen-2.5-72b",
        "latency_ms": 415,
        "cost": 0.0042,
        "rationale": "Multi-turn context requires higher reasoning density.",
        "created_at": "2024-10-14T14:22:58"
    },
    {
        "id": "log-003",
        "prospect_id": None,
        "complexity": "Critical (Creative)",
        "model_chosen": "GPT-4o",
        "latency_ms": 890,
        "cost": 0.0310,
        "rationale": "Complex objection handling detected. Routing to Frontier model.",
        "created_at": "2024-10-14T14:19:12"
    },
    {
        "id": "log-004",
        "prospect_id": None,
        "complexity": "Low (Syntactic)",
        "model_chosen": "llama-3.1-8b-instant",
        "latency_ms": 138,
        "cost": 0.0002,
        "rationale": "Data formatting request. High-speed local routing selected.",
        "created_at": "2024-10-14T14:15:44"
    },
]

@router.get("/")
def get_routing_logs(db: Session = Depends(get_db)):
    # Read real logs from SQLite
    db_logs = db.query(RoutingLogTable)\
        .order_by(RoutingLogTable.created_at.desc())\
        .limit(50)\
        .all()

    real_logs = [
        {
            "id": log.id,
            "prospect_id": log.prospect_id,
            "complexity": log.complexity,
            "model_chosen": log.model_chosen,
            "latency_ms": log.latency_ms,
            "cost": log.cost,
            "rationale": log.rationale,
            "created_at": log.created_at.isoformat() if log.created_at else ""
        }
        for log in db_logs
    ]

    # If no real logs yet, return mock seed data so UI is never empty
    if not real_logs:
        return MOCK_ROUTING_LOGS

    # Return real logs + mock logs combined (real ones on top)
    return real_logs + MOCK_ROUTING_LOGS

@router.post("/")
def create_routing_log(log: dict, db: Session = Depends(get_db)):
    new_log = RoutingLogTable(
        id=str(uuid.uuid4()),
        prospect_id=log.get("prospect_id"),
        complexity=log.get("complexity"),
        model_chosen=log.get("model_chosen"),
        latency_ms=log.get("latency_ms"),
        cost=log.get("cost"),
        rationale=log.get("rationale"),
        created_at=datetime.utcnow()
    )
    db.add(new_log)
    db.commit()
    return {"id": new_log.id, "status": "created"}