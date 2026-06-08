import uuid
from datetime import datetime

from sqlalchemy.orm import Session

from db.tables import MemoryTable


async def store_memory(
    db: Session,
    prospect_id: str,
    memory_type: str,
    title: str,
    content: str,
    importance: int = 5,
) -> dict:
    mem = MemoryTable(
        id=str(uuid.uuid4()),
        prospect_id=prospect_id,
        type=memory_type,
        title=title,
        content=content,
        importance=importance,
        created_at=datetime.utcnow(),
    )
    db.add(mem)
    db.commit()
    db.refresh(mem)
    return {
        "id": mem.id,
        "type": mem.type,
        "title": mem.title,
        "content": mem.content,
        "importance": mem.importance,
        "created_at": mem.created_at.isoformat(),
    }


async def recall_memories(
    db: Session, prospect_id: str, query: str = "", top_k: int = 5
) -> list:
    memories = (
        db.query(MemoryTable)
        .filter(MemoryTable.prospect_id == prospect_id)
        .order_by(MemoryTable.importance.desc(), MemoryTable.created_at.desc())
        .limit(top_k * 2)
        .all()
    )
    if query:
        query_words = set(query.lower().split())

        def relevance(m):
            text_words = set((m.title + " " + m.content).lower().split())
            return len(query_words & text_words)

        memories = sorted(memories, key=relevance, reverse=True)
    return [
        {
            "id": m.id,
            "type": m.type,
            "title": m.title,
            "content": m.content,
            "importance": m.importance,
            "created_at": m.created_at.isoformat(),
        }
        for m in memories[:top_k]
    ]


async def build_prospect_context(db: Session, prospect_id: str) -> str:
    memories = (
        db.query(MemoryTable)
        .filter(MemoryTable.prospect_id == prospect_id)
        .order_by(MemoryTable.created_at.desc())
        .all()
    )
    if not memories:
        return "No prior memory for this prospect."
    sections = {}
    for m in memories:
        sections.setdefault(m.type.upper(), []).append(f"- {m.title}: {m.content}")
    context = "PROSPECT MEMORY CONTEXT:\n"
    for section, items in sections.items():
        context += f"\n[{section}]:\n" + "\n".join(items)
    return context


async def get_all_memories_for_prospect(db: Session, prospect_id: str) -> list:
    memories = (
        db.query(MemoryTable)
        .filter(MemoryTable.prospect_id == prospect_id)
        .order_by(MemoryTable.created_at.desc())
        .all()
    )
    return [
        {
            "id": m.id,
            "type": m.type,
            "title": m.title,
            "content": m.content,
            "importance": m.importance,
            "created_at": m.created_at.isoformat(),
        }
        for m in memories
    ]
