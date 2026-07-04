"""Fallback si Ollama est indisponible : réponse construite à partir des
documents retrouvés par le RAG, streamée mot par mot pour la démo."""

import asyncio
from collections.abc import AsyncIterator


async def stream_chat(documents: list[dict], user_message: str) -> AsyncIterator[str]:
    if documents:
        answer = (
            "⚠️ Mode dégradé : le modèle souverain est momentanément indisponible. "
            "Voici les extraits du corpus de l'Assemblée nationale les plus pertinents "
            f"pour votre question « {user_message} » :\n\n"
        )
        for doc in documents[:3]:
            excerpt = doc["content"][:400].rsplit(" ", 1)[0]
            answer += f"— {doc['title']} : {excerpt}…\n\n"
        answer += "Ces extraits sont cités dans les sources ci-dessous."
    else:
        answer = (
            "⚠️ Mode dégradé : le modèle souverain est momentanément indisponible et "
            "aucun document du corpus ne correspond à votre question. "
            "Veuillez réessayer dans quelques instants."
        )
    for word in answer.split(" "):
        yield word + " "
        await asyncio.sleep(0.015)
