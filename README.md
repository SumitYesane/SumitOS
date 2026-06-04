# Interview Copilot

Interview Copilot is a local-first interview prep assistant focused on a floating desktop overlay that listens to your voice, transcribes your question, and returns the best stored answer from the local database. It does not call any AI APIs during usage.

## Stack

- Frontend: React + TypeScript + Vite + Tailwind CSS
- Desktop shell: Electron always-on-top overlay window
- Backend: FastAPI + Python
- Database: SQLite with a SQLAlchemy structure that can move to PostgreSQL later
- Search: exact match, keyword scoring, and fuzzy search with `rapidfuzz`
- Voice input: browser Speech Recognition API where supported

## Project Structure

```text
backend/
  app/
frontend/
README.md
```

## Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at `http://127.0.0.1:8000`.

## Desktop Overlay Setup

```bash
cd frontend
npm install
npm run desktop
```

This starts the overlay desktop app and launches the FastAPI backend in the background on `127.0.0.1:8765`.

## Optional Browser Mode

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload

cd ../frontend
npm install
npm run dev
```

If you want a custom backend URL in browser mode, create `.env` inside `frontend/`:

```bash
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## API Endpoints

- `GET /health`
- `GET /questions`
- `POST /questions`
- `PUT /questions/{id}`
- `DELETE /questions/{id}`
- `POST /ask`

Example request:

```json
{
  "query": "Walk me through your RAG project"
}
```

Example response:

```json
{
  "matched_question": "Walk me through your RAG project",
  "category": "Projects",
  "confidence": 0.98,
  "short_answer": "...",
  "medium_answer": "...",
  "deep_answer": "...",
  "follow_up_questions": ["..."],
  "suggestions": []
}
```

## Notes

- Seed data is included for projects, FastAPI, SQL, system design, HR, Python, and React prompts.
- The popup assistant runs as a frameless always-on-top desktop overlay, supports voice input, and returns instant answer modes for `30 sec`, `2 min`, `Deep answer`, and `Follow-ups`.
- The schema includes `embedding_hint` so embeddings or `pgvector` can be added later without restructuring the app.
