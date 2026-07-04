from fastapi import APIRouter

from app.config import OLLAMA_MODEL
from app.services import ollama_client, rag_service

router = APIRouter()


@router.get("/api/health")
async def health():
    ollama_up = await ollama_client.is_up()
    return {
        "status": "ok",
        "ollama": "up" if ollama_up else "down",
        "model": OLLAMA_MODEL,
        "corpus_chunks": len(rag_service._index.chunks),
        "mode": "souverain" if ollama_up else "dégradé",
    }
