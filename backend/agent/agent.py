import uuid
from datetime import datetime

from sqlalchemy.orm import Session

from agent.classifier import classify_complexity
from agent.groq_client import MODELS, call_groq
from agent.memory import (
    build_prospect_context,
    get_all_memories_for_prospect,
    recall_memories,
    store_memory,
)
from agent.prompts import (
    MEMORY_EXTRACTOR_SYSTEM,
    SALES_AGENT_SYSTEM,
    STAGE_DETECTOR_SYSTEM,
)
from db.tables import MessageTable, RoutingLogTable


async def run_agent(db: Session, prospect_id: str, user_message: str) -> dict:
    # 1. RECALL
    recalled = await recall_memories(db, prospect_id, user_message, top_k=5)

    # 2. CONTEXT
    context = await build_prospect_context(db, prospect_id)

    # 3. CLASSIFY
    history = db.query(MessageTable).filter(MessageTable.prospect_id == prospect_id).all()
    classification = classify_complexity(user_message, len(history))

    # 4. BUILD PROMPT
    system = SALES_AGENT_SYSTEM + "\n\n" + context
    messages = [{"role": m.role, "content": m.content} for m in history[-6:]]
    messages.append({"role": "user", "content": user_message})

    # 5. GENERATE (main response)
    result = await call_groq(classification["model"], messages, system)

    # 6. EXTRACT MEMORIES (use FAST model to keep cost low)
    extract_prompt = f"User said: {user_message}\nAgent replied: {result['content']}"
    extract_result = await call_groq(
        MODELS["FAST"],
        [{"role": "user", "content": extract_prompt}],
        MEMORY_EXTRACTOR_SYSTEM,
    )
    new_memories = []
    try:
        import json
        import re

        raw = extract_result["content"]
        raw = re.sub(r"```json|```", "", raw).strip()
        extracted = json.loads(raw)
        for mem in extracted:
            stored = await store_memory(
                db,
                prospect_id,
                mem["type"],
                mem["title"],
                mem["content"],
                mem.get("importance", 5),
            )
            new_memories.append(stored)
    except Exception as e:
        print(f"Memory extraction parse error: {e}")

    # 7. DETECT STAGE (use FAST model)
    stage_result = await call_groq(
        MODELS["FAST"],
        [{"role": "user", "content": extract_prompt}],
        STAGE_DETECTOR_SYSTEM,
    )
    deal_stage = "Discovery"
    try:
        import json
        import re

        raw = re.sub(r"```json|```", "", stage_result["content"]).strip()
        stage_data = json.loads(raw)
        deal_stage = stage_data.get("stage", "Discovery")
    except Exception as e:
        print(f"Stage detection parse error: {e}")

    # 8. OPPORTUNITY SCORE
    all_mems = await get_all_memories_for_prospect(db, prospect_id)
    score = 50
    types = [m["type"] for m in all_mems]
    if "buying_signal" in types:
        score += 10
    if any(
        m["type"] == "stakeholder" and "decision" in m["content"].lower()
        for m in all_mems
    ):
        score += 10
    high_objections = [
        m for m in all_mems if m["type"] == "objection" and m["importance"] >= 7
    ]
    score -= len(high_objections) * 10
    if "competitor" in types:
        score -= 10
    stage_bonus = {
        "Qualified": 5,
        "Discovery": 8,
        "Demo": 12,
        "Negotiation": 18,
        "Closed Won": 30,
    }.get(deal_stage, 0)
    score += stage_bonus
    score = max(0, min(100, score))

    # 9. FOLLOW-UP
    followup_result = await call_groq(
        MODELS["FAST"],
        [
            {
                "role": "user",
                "content": f"Based on this sales conversation, suggest ONE specific follow-up action in max 10 words: {extract_prompt}",
            }
        ],
    )
    follow_up = followup_result["content"].strip().strip('"')

    # 10. LOG ROUTING
    log = RoutingLogTable(
        id=str(uuid.uuid4()),
        prospect_id=prospect_id,
        complexity=classification["level"],
        model_chosen=classification["model"],
        latency_ms=result["latency_ms"],
        cost=result["cost"],
        rationale=classification["rationale"],
        created_at=datetime.utcnow(),
    )
    db.add(log)

    # 11. SAVE MESSAGE
    user_msg = MessageTable(
        id=str(uuid.uuid4()),
        prospect_id=prospect_id,
        role="user",
        content=user_message,
        created_at=datetime.utcnow(),
    )
    ai_msg = MessageTable(
        id=str(uuid.uuid4()),
        prospect_id=prospect_id,
        role="assistant",
        content=result["content"],
        model_used=classification["model"],
        cost=result["cost"],
        latency_ms=result["latency_ms"],
        created_at=datetime.utcnow(),
    )
    db.add(user_msg)
    db.add(ai_msg)
    db.commit()

    return {
        "reply": result["content"],
        "model_used": classification["model"],
        "cost": result["cost"],
        "latency_ms": result["latency_ms"],
        "memories_recalled": recalled,
        "new_memories": new_memories,
        "deal_stage": deal_stage,
        "opportunity_score": score,
        "follow_up_suggestion": follow_up,
        "routing_rationale": classification["rationale"],
        "complexity_score": classification["score"],
    }
