#!/usr/bin/env bash
# Lancement complet de LASSAY : Ollama + backend FastAPI + frontend Vite.
set -e
cd "$(dirname "$0")"

OLLAMA_MODEL="${OLLAMA_MODEL:-llama3.1:8b}"

echo "── LASSAY — démarrage ──────────────────────────────"

# 1. Ollama
if ! curl -s --max-time 2 http://localhost:11434/api/tags > /dev/null; then
  echo "→ Démarrage d'Ollama…"
  (ollama serve > /dev/null 2>&1 &)
  sleep 2
fi
if ! ollama list | grep -q "${OLLAMA_MODEL%%:*}"; then
  echo "→ Téléchargement du modèle $OLLAMA_MODEL (une seule fois)…"
  ollama pull "$OLLAMA_MODEL"
fi
echo "✓ Ollama prêt ($OLLAMA_MODEL)"

# 2. Backend
if [ ! -d backend/.venv ]; then
  echo "→ Création de l'environnement Python…"
  python3 -m venv backend/.venv
  backend/.venv/bin/pip install -q -r backend/requirements.txt
fi
(cd backend && .venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000 &)
echo "✓ Backend sur http://localhost:8000 (santé : /api/health)"

# 3. Frontend
if [ ! -d frontend/node_modules ]; then
  echo "→ Installation des dépendances frontend…"
  (cd frontend && npm install)
fi
echo "✓ Frontend sur http://localhost:5173"
echo "────────────────────────────────────────────────────"
(cd frontend && npm run dev)
