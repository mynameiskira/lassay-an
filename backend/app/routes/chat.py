import logging

from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from pydantic import BaseModel

from app.prompts.system import build_system_prompt
from app.services import fallback_client, ollama_client, rag_service

logger = logging.getLogger("lassay.chat")

router = APIRouter()

MAX_HISTORY_MESSAGES = 12


def _sources_payload(documents: list[dict]) -> list[dict]:
    seen: set[str] = set()
    sources = []
    for doc in documents:
        if doc["title"] in seen:
            continue
        seen.add(doc["title"])
        sources.append({"label": doc["title"], "url": doc.get("url", "")})
    return sources


async def _answer(history: list[dict], question: str):
    """Génère (tokens streamés, documents utilisés). Fallback si Ollama est down."""
    documents = await rag_service.retrieve(question)
    system_prompt = build_system_prompt(documents)
    if await ollama_client.is_up():
        stream = ollama_client.stream_chat(system_prompt, history, question)
    else:
        logger.warning("Ollama indisponible — bascule en mode dégradé")
        stream = fallback_client.stream_chat(documents, question)
    return stream, documents


@router.websocket("/ws/chat")
async def ws_chat(websocket: WebSocket):
    await websocket.accept()
    history: list[dict] = []
    logger.info("Session WebSocket ouverte")
    try:
        while True:
            data = await websocket.receive_json()
            if data.get("type") != "message":
                continue
            question = (data.get("content") or "").strip()
            if not question:
                continue
            logger.info("Question reçue : %s", question[:200])
            try:
                stream, documents = await _answer(history[-MAX_HISTORY_MESSAGES:], question)
                answer = ""
                async for token in stream:
                    answer += token
                    await websocket.send_json({"type": "token", "content": token})
                await websocket.send_json(
                    {"type": "done", "sources": _sources_payload(documents)}
                )
                history += [
                    {"role": "user", "content": question},
                    {"role": "assistant", "content": answer},
                ]
                logger.info("Réponse envoyée (%d caractères, %d sources)", len(answer), len(documents))
            except Exception:
                logger.exception("Erreur pendant la génération")
                await websocket.send_json(
                    {"type": "error", "content": "Une erreur est survenue pendant la génération."}
                )
    except WebSocketDisconnect:
        logger.info("Session WebSocket fermée")


class ChatRequest(BaseModel):
    message: str
    history: list[dict] = []


@router.post("/api/chat")
async def rest_chat(req: ChatRequest):
    """Fallback REST (sans streaming) si le WebSocket pose problème."""
    stream, documents = await _answer(req.history[-MAX_HISTORY_MESSAGES:], req.message)
    answer = "".join([token async for token in stream])
    return {"answer": answer, "sources": _sources_payload(documents)}
