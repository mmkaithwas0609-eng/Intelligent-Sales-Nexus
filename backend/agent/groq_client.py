import os
import time

import groq
from dotenv import load_dotenv

load_dotenv()

MODELS = {
    "FAST": "llama-3.1-8b-instant",
    "MID": "llama-3.1-70b-versatile",
    "STRONG": "qwen/qwen3-32b",
}

COST_PER_1K_TOKENS = {
    "llama-3.1-8b-instant": 0.00005,
    "llama-3.1-70b-versatile": 0.00059,
    "qwen/qwen3-32b": 0.00090,
}

client = groq.Groq(api_key=os.getenv("GROQ_API_KEY"))


async def call_groq(model: str, messages: list, system_prompt: str = "") -> dict:
    start = time.time()
    try:
        all_messages = []
        if system_prompt:
            all_messages.append({"role": "system", "content": system_prompt})
        all_messages.extend(messages)

        response = client.chat.completions.create(
            model=model,
            messages=all_messages,
            max_tokens=512,
            temperature=0.7,
        )
        latency_ms = int((time.time() - start) * 1000)
        content = response.choices[0].message.content
        tokens_used = response.usage.total_tokens if response.usage else 200
        estimated_cost = (tokens_used / 1000) * COST_PER_1K_TOKENS.get(model, 0.001)
        return {
            "content": content,
            "latency_ms": latency_ms,
            "cost": estimated_cost,
            "model": model,
        }
    except Exception as e:
        print(f"Groq error with {model}: {e}. Falling back to FAST model.")
        if model != MODELS["FAST"]:
            return await call_groq(MODELS["FAST"], messages, system_prompt)
        return {
            "content": "I'm having trouble responding right now. Please try again.",
            "latency_ms": 0,
            "cost": 0,
            "model": model,
        }


if __name__ == "__main__":
    import asyncio

    result = asyncio.run(
        call_groq(MODELS["FAST"], [{"role": "user", "content": "Say hello in one sentence."}])
    )
    print(result)
