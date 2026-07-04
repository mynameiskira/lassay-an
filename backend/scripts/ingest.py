"""Vérifie le corpus et affiche les statistiques d'ingestion.

L'index TF-IDF est reconstruit en mémoire à chaque démarrage du backend ;
ce script sert à contrôler le corpus avant de lancer le serveur.
Usage : python scripts/ingest.py
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.config import CORPUS_DIR
from app.services import rag_service


def main() -> None:
    files = sorted(CORPUS_DIR.glob("*.md")) if CORPUS_DIR.exists() else []
    if not files:
        print(f"Aucun fichier dans {CORPUS_DIR} — ajoutez des .md avec front matter (title/source/url).")
        sys.exit(1)
    chunks = rag_service.load_corpus()
    print(f"Corpus : {len(files)} fichiers, {chunks} chunks indexés")
    for f in files:
        print(f"  - {f.name}")


if __name__ == "__main__":
    main()
