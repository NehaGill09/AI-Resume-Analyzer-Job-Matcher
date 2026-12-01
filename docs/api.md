# API reference

Base URL in local development: `http://localhost:8000`

## GET /health
Simple health check:
```json
{"status":"ok","service":"resume-analyzer-api"}
``

## POST /api/analyze
Multipart form upload:
- `file`: PDF resume, max 5 MB by default
- `job_description`: text, at least 40 characters

Returns score, skill match %, keyword coverage %, matched/missing skills, detected sections, word counts, suggestions, and a disclaimer.

Validation errors return standard FastAPI `detail` messages. PDFs are not persisted.
