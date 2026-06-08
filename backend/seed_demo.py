import asyncio
import uuid
from datetime import datetime

from db.store import SessionLocal
from db.tables import MessageTable, MemoryTable
from agent.agent import run_agent


async def seed():
    db = SessionLocal()

    # Clear existing messages and memories for prospect-001
    db.query(MessageTable).filter(MessageTable.prospect_id == "prospect-001").delete()
    db.query(MemoryTable).filter(MemoryTable.prospect_id == "prospect-001").delete()
    db.commit()

    # Seed 4 memories directly (simulating past conversations)
    memories = [
        ("stage_change", "Qualified Lead", "BANT criteria met. Initial discovery completed with positive outcome.", 6, datetime(2024, 10, 5, 11, 0)),
        ("budget", "Fiscal Cycle", "Infrastructure budget is $1M+, approved through 2025.", 8, datetime(2024, 10, 10, 9, 15)),
        ("stakeholder", "CTO Approval Required", "All contracts above $100k require CTO sign-off before commitment.", 9, datetime(2024, 10, 10, 9, 20)),
        ("objection", "Implementation Timing", "Team capacity concern during peak retail season — prefers post-January deployment.", 7, datetime(2024, 10, 12, 14, 0)),
        ("buying_signal", "Tech Stack Alignment", "Sarah confirmed their Kubernetes migration matches our native integration path perfectly.", 9, datetime(2024, 10, 14, 10, 30)),
    ]
    for mtype, title, content, importance, created_at in memories:
        mem = MemoryTable(
            id=str(uuid.uuid4()),
            prospect_id="prospect-001",
            type=mtype,
            title=title,
            content=content,
            importance=importance,
            created_at=created_at,
        )
        db.add(mem)
    db.commit()

    print(f"✅ Seeded {len(memories)} memories for Sarah Chen")
    print("Memory types:", [m[0] for m in memories])
    print()
    print("Now run the LIVE demo — type this in the chat:")
    print('  "What is the current status of the AcmeCorp pilot? Did Sarah mention anything about the Q4 budget or implementation timing?"')
    print()
    print("The agent should recall all 5 memories and respond with full personalized context.")
    db.close()


asyncio.run(seed())
