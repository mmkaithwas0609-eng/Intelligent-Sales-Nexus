from fastapi import APIRouter, Depends
from datetime import datetime
from sqlalchemy.orm import Session
from models.memory import MemoryCreate, MemoryType
from db.store import get_db
from db.tables import MemoryTable
import uuid

router = APIRouter(prefix="/api/memories", tags=["memories"])


def _memory_to_dict(m: MemoryTable) -> dict:
    return {
        "id": m.id,
        "prospect_id": m.prospect_id,
        "type": m.type,
        "title": m.title,
        "content": m.content,
        "importance": m.importance,
        "created_at": m.created_at,
    }


@router.get("/", response_model=list)
async def get_all_memories(db: Session = Depends(get_db)):
    memories = db.query(MemoryTable).order_by(MemoryTable.created_at.desc()).all()
    return [_memory_to_dict(m) for m in memories]


@router.get("/{prospect_id}", response_model=list)
async def get_memories_by_prospect(prospect_id: str, db: Session = Depends(get_db)):
    memories = (
        db.query(MemoryTable)
        .filter(MemoryTable.prospect_id == prospect_id)
        .order_by(MemoryTable.created_at.desc())
        .all()
    )
    return [_memory_to_dict(m) for m in memories]


@router.post("/", response_model=dict)
async def create_memory(memory: MemoryCreate, db: Session = Depends(get_db)):
    new_mem = MemoryTable(
        id=str(uuid.uuid4()),
        prospect_id=memory.prospect_id,
        type=memory.type.value if isinstance(memory.type, MemoryType) else memory.type,
        title=memory.title,
        content=memory.content,
        importance=memory.importance,
        created_at=datetime.utcnow(),
    )
    db.add(new_mem)
    db.commit()
    db.refresh(new_mem)
    return _memory_to_dict(new_mem)
