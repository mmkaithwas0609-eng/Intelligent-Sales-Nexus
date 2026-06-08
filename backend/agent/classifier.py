def classify_complexity(message: str, history_length: int = 0) -> dict:
    message_lower = message.lower()
    score = 3  # base score

    # Length signal
    if len(message) > 200:
        score += 2
    elif len(message) > 100:
        score += 1

    # Context signal
    if history_length > 6:
        score += 1

    # Keyword signals — COMPLEX (7-10)
    complex_keywords = [
        "contract",
        "legal",
        "procurement",
        "enterprise",
        "sla",
        "compliance",
        "negotiate",
        "board",
        "executive",
        "cancel",
        "churn",
        "competitor",
        "salesforce",
        "hubspot",
        "going with someone else",
        "final decision",
    ]
    if any(k in message_lower for k in complex_keywords):
        score += 4

    # Keyword signals — MEDIUM (4-6)
    medium_keywords = [
        "price",
        "cost",
        "expensive",
        "budget",
        "timing",
        "concern",
        "objection",
        "worry",
        "hesitant",
        "approval",
        "manager",
        "team",
        "follow up",
        "next steps",
        "proposal",
    ]
    if any(k in message_lower for k in medium_keywords):
        score += 2

    score = min(score, 10)

    if score <= 3:
        return {
            "score": score,
            "level": "Low (Syntactic)",
            "model": "llama-3.1-8b-instant",
            "rationale": "Routine intent. Sub-10B parameter sufficient.",
        }
    elif score <= 6:
        return {
            "score": score,
            "level": "Mid (Logical)",
            "model": "llama-3.1-70b-versatile",
            "rationale": "Multi-turn context requires higher reasoning density.",
        }
    else:
        return {
            "score": score,
            "level": "Critical (Creative)",
            "model": "qwen/qwen3-32b",
            "rationale": "Complex objection or negotiation detected. Routing to frontier model.",
        }
