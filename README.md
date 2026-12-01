# AI Resume Analyzer & Job Matcher

A full-stack ATS-style resume analysis app. Upload a PDF resume, paste a job description, and receive an explainable match score, matched skills, skill gaps, keyword coverage, actionable suggestions, and a downloadable JSON report.

## Stack
- React + TypeScript + Vite frontend
- FastAPI backend with PDF extraction (PyMuPDF)
- Transparent rule-based analysis (works offline; no AI key required)
- AI provider integration is not enabled in this baseline (the current analyzer is deterministic and local)
- Docker Compose for local setup

## Run locally
### Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate | macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
### Frontend
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. API docs: http://localhost:8000/docs.

## Docker
From repository root: `docker compose up --build`, then open http://localhost:5173.

## Analysis notes
The score is a heuristic, explainable estimate based on skill overlap, keyword coverage, and resume content signals—not a hiring decision or guarantee of ATS behavior. The app only analyzes user-supplied files/text and does not send content to external AI providers unless optional AI settings are configured.

## Security
PDF uploads are size-limited, content type and extension checked, parsed in memory, and never persisted by default. Avoid uploading sensitive personal information to hosted instances.

## Project structure
```
backend/app/      FastAPI routes, extraction, analysis
frontend/src/      React UI
docs/             architecture notes
```
