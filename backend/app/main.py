from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.analysis import analyze_resume
from app.extract import extract_pdf
import os

app = FastAPI(title="Resume Analyzer API", version="1.0.0", description="Explainable resume-to-job matching API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

MAX_UPLOAD_MB = int(os.getenv("MAX_UPLOAD_MB", "5"))

@app.get("/health")
def health():
    return {"status": "ok", "service": "resume-analyzer-api"}

@app.post("/api/analyze")
async def analyze(file: UploadFile = File(...), job_description: str = Form(...)):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(400, "Please upload a PDF resume.")
    if file.content_type not in ("application/pdf", "application/octet-stream"):
        raise HTTPException(400, "Upload must be a PDF.")
    content = await file.read()
    if len(content) > MAX_UPLOAD_MB * 1024 * 1024:
        raise HTTPException(413, f"PDF must be smaller than {MAX_UPLOAD_MB} MB.")
    if not content.startswith(b"%PDF"):
        raise HTTPException(400, "File does not appear to be a valid PDF.")
    if len(job_description.strip()) < 40:
        raise HTTPException(400, "Please provide a job description with at least 40 characters.")
    try:
        resume_text = extract_pdf(content)
    except ValueError as exc:
        raise HTTPException(400, str(exc))
    if len(resume_text.strip()) < 80:
        raise HTTPException(422, "Could not extract enough text. Is the PDF scanned? Try a text-based PDF.")
    return analyze_resume(resume_text, job_description)
