"""Recherche sémantique légère sur le corpus de l'Assemblée nationale.

MVP : TF-IDF pur Python (aucune dépendance lourde), interface identique à
celle prévue pour ChromaDB — `retrieve()` pourra être rebranchée sur la base
vectorielle de Bilal sans toucher au reste du backend.
"""

import logging
import math
import re
import unicodedata
from collections import Counter
from pathlib import Path

from app.config import CORPUS_DIR, RAG_TOP_K

logger = logging.getLogger("lassay.rag")

_STOPWORDS = {
    "le", "la", "les", "un", "une", "des", "du", "de", "d", "l", "au", "aux",
    "et", "ou", "a", "à", "en", "dans", "sur", "par", "pour", "avec", "sans",
    "ce", "cette", "ces", "son", "sa", "ses", "leur", "leurs", "il", "elle",
    "ils", "elles", "on", "nous", "vous", "je", "tu", "que", "qui", "quoi",
    "dont", "où", "ne", "pas", "plus", "est", "sont", "être", "avoir", "fait",
    "comme", "mais", "donc", "or", "ni", "car", "si", "se", "s", "qu", "n",
    "y", "quel", "quelle", "quels", "quelles", "peut", "sous",
}

_CHUNK_SIZE = 900
_CHUNK_OVERLAP = 180


def _normalize(text: str) -> str:
    text = unicodedata.normalize("NFD", text.lower())
    return "".join(c for c in text if unicodedata.category(c) != "Mn")


def _tokenize(text: str) -> list[str]:
    return [t for t in re.findall(r"[a-z0-9]+", _normalize(text)) if t not in _STOPWORDS and len(t) > 1]


def _parse_front_matter(raw: str) -> tuple[dict, str]:
    meta: dict = {}
    body = raw
    if raw.startswith("---"):
        end = raw.find("---", 3)
        if end != -1:
            for line in raw[3:end].strip().splitlines():
                if ":" in line:
                    key, _, value = line.partition(":")
                    meta[key.strip()] = value.strip()
            body = raw[end + 3 :].strip()
    return meta, body


def _split_chunks(body: str) -> list[str]:
    paragraphs = [p.strip() for p in body.split("\n\n") if p.strip()]
    chunks: list[str] = []
    current = ""
    for para in paragraphs:
        if current and len(current) + len(para) > _CHUNK_SIZE:
            chunks.append(current)
            current = current[-_CHUNK_OVERLAP:] + "\n" + para
        else:
            current = (current + "\n\n" + para).strip()
    if current:
        chunks.append(current)
    return chunks


class _Index:
    def __init__(self) -> None:
        self.chunks: list[dict] = []
        self.doc_freq: Counter = Counter()
        self.vectors: list[dict[str, float]] = []

    def build(self, corpus_dir: Path) -> None:
        self.chunks, self.doc_freq, self.vectors = [], Counter(), []
        files = sorted(corpus_dir.glob("*.md")) if corpus_dir.exists() else []
        token_lists: list[list[str]] = []
        for path in files:
            meta, body = _parse_front_matter(path.read_text(encoding="utf-8"))
            for chunk in _split_chunks(body):
                self.chunks.append(
                    {
                        "content": chunk,
                        "title": meta.get("title", path.stem),
                        "source": meta.get("source", "Corpus AN"),
                        "url": meta.get("url", ""),
                        "date": meta.get("date", ""),
                    }
                )
                token_lists.append(_tokenize(chunk))
        for tokens in token_lists:
            self.doc_freq.update(set(tokens))
        n = max(len(token_lists), 1)
        for tokens in token_lists:
            counts = Counter(tokens)
            total = max(sum(counts.values()), 1)
            vec = {
                term: (count / total) * math.log(1 + n / self.doc_freq[term])
                for term, count in counts.items()
            }
            norm = math.sqrt(sum(w * w for w in vec.values())) or 1.0
            self.vectors.append({t: w / norm for t, w in vec.items()})
        logger.info("Index RAG construit : %d fichiers, %d chunks", len(files), len(self.chunks))


_index = _Index()


def load_corpus() -> int:
    _index.build(CORPUS_DIR)
    return len(_index.chunks)


async def retrieve(query: str, top_k: int = RAG_TOP_K) -> list[dict]:
    """Retourne les documents les plus pertinents.

    Chaque dict contient : content, title, source, url, score.
    """
    if not _index.chunks:
        return []
    counts = Counter(_tokenize(query))
    total = max(sum(counts.values()), 1)
    n = len(_index.chunks)
    qvec = {
        term: (count / total) * math.log(1 + n / max(_index.doc_freq.get(term, 0), 1))
        for term, count in counts.items()
    }
    qnorm = math.sqrt(sum(w * w for w in qvec.values())) or 1.0
    scored = []
    for chunk, vec in zip(_index.chunks, _index.vectors):
        score = sum(w * vec.get(t, 0.0) for t, w in qvec.items()) / qnorm
        if score > 0.02:
            scored.append((score, chunk))
    scored.sort(key=lambda x: x[0], reverse=True)
    return [{**chunk, "score": round(score, 4)} for score, chunk in scored[:top_k]]
