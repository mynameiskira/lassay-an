"""Client async vers Ollama (LLM auto-hébergé), streaming token par token."""

import json
import logging
from collections.abc import AsyncIterator

import httpx

from app.config import OLLAMA_MODEL, OLLAMA_URL

logger = logging.getLogger("lassay.ollama")


async def is_up() -> bool:
    try:
        async with httpx.AsyncClient(timeout=2.0) as client:
            r = await client.get(f"{OLLAMA_URL}/api/tags")
            return r.status_code == 200
    except httpx.HTTPError:
        return False


async def stream_chat(
    system_prompt: str, history: list[dict], user_message: str
) -> AsyncIterator[str]:
    """Streame la réponse du modèle. `history` : [{"role": "user"|"assistant", "content": str}]."""
    messages = (
        [{"role": "system", "content": system_prompt}]
        + history
        + [{"role": "user", "content": user_message}]
    )
    payload = {
        "model": OLLAMA_MODEL,
        "messages": messages,
        "stream": True,
        "options": {"temperature": 0.3, "num_ctx": 8192},
    }
    # read=300 : le premier token peut être long à venir quand Ollama charge le modèle à froid
    async with httpx.AsyncClient(timeout=httpx.Timeout(300.0, connect=5.0)) as client:
        async with client.stream("POST", f"{OLLAMA_URL}/api/chat", json=payload) as resp:
            resp.raise_for_status()
            async for line in resp.aiter_lines():
                if not line.strip():
                    continue
                data = json.loads(line)
                token = data.get("message", {}).get("content", "")
                if token:
                    yield token
                if data.get("done"):
                    return
