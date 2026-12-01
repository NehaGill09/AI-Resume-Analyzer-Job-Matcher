# Architecture & data flow

1. Browser uploads PDF and job description as multipart form data.
2. FastAPI validates file extension, media type, size, PDF magic bytes, and description length.
3. PyMuPDF extracts text in memory. Encrypted PDFs and textless/scanned PDFs are rejected with actionable errors.
4. Heuristic analysis detects skills in both documents, estimates overlap and keyword coverage, checks basic resume sections, and generates suggestions.
5. Structured JSON is returned to the React client. No files or analysis results are stored.

The heuristic score is a product demo metric; it is not a validated ATS prediction. Optional AI provider configuration is reserved in Compose but not wired into this baseline.
