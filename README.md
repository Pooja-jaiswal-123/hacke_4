# queryGPT

Lightweight SQL/LLM query assistant with a FastAPI backend and a Vite + React frontend.

## Overview

This repository implements a small app that accepts natural-language queries, translates them to SQL (or otherwise queries your schema), and returns results with simple visualization in the frontend.

Key parts:
- `backend/`: FastAPI application and database/schema helpers.
- `frontend/`: Vite + React UI that communicates with the backend API.

## Requirements

- Python 3.10+ (for backend)
- Node.js 16+ / npm or Yarn (for frontend)

Backend Python dependencies are listed in `backend/requirements.txt`.

## Quickstart

1. Backend

Windows (PowerShell / CMD):

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
# start the API on port 8000
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite typically serves the frontend at `http://localhost:5173` and the backend at `http://localhost:8000`.

## Environment & Configuration

- The backend uses environment configuration in `backend/config.py` and may read from a `.env` file. Create a `.env` in `backend/` if needed (for API keys, DB URLs, etc.).
- See `backend/schema.sql` and `backend/schema_loader.py` to initialize or inspect the database schema.

## Project Structure

- `backend/`
  - `main.py` — FastAPI entrypoint
  - `llm.py`, `migrate.py`, `db.py`, `models.py` — core backend modules
  - `requirements.txt` — Python deps
  - `schema.sql`, `schema_loader.py` — DB schema and loader

- `frontend/`
  - `src/` — React components and app code
  - `package.json`, `vite.config.js` — frontend config

## Development notes & Next steps

- If you want the backend on a different port, update the frontend API base URL in `frontend/src/api/query.js`.
- To persist data, point `db.py` to a persistent DB and run `schema_loader.py` to create tables from `schema.sql`.
- Add an `.env.example` with the required env vars for new contributors.

## License

Add a license if you plan to publish or share this project.
# QueryGPT — NikahForever

Ask your database anything in plain English or Hinglish.

---

## Setup

### Backend

```bash
cd backend
pip install -r requirements.txt

# Edit .env and add your Groq API key
# GROQ_API_KEY=your_key_here

uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Opens at http://localhost:5173
```

---

## Features

- Natural language → SQL via Groq (llama-3.3-70b-versatile)
- Hinglish support
- Read-only enforced (INSERT/UPDATE/DELETE/DROP blocked)
- Auto-detects result type: table / chart / scalar / clarification
- Collapsible SQL transparency block
- Multi-turn conversation context
- Phone & email fields never exposed

## Stack

- **Backend:** FastAPI + Python + SQLite
- **LLM:** Groq (llama-3.3-70b-versatile)
- **Frontend:** React + Vite + Zustand + Chart.js
