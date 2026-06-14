"""
Router: /api/v1/resume endpoints
"""

from fastapi import APIRouter, UploadFile, File, Form, HTTPException

from app.models.schemas import ATSScoreResponse
from app.services.pdf_extractor import extract_text_from_pdf
from app.services.gemini_scorer import score_resume

router = APIRouter(prefix="/api/v1/resume", tags=["resume"])

ALLOWED_CONTENT_TYPES = {"application/pdf"}
MAX_FILE_SIZE_MB = 5


@router.post("/score", response_model=ATSScoreResponse)
async def score_resume_endpoint(
    resume: UploadFile = File(..., description="Resume PDF file"),
    job_description: str = Form(..., description="Job description text"),
):
    """
    Upload a resume PDF + paste a job description.
    Returns an ATS-friendliness score (0-100) with category breakdowns
    and actionable improvement tips.
    """

    # ── Validate file type ───────────────────────────────────────
    if resume.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{resume.content_type}'. Please upload a PDF.",
        )

    # ── Validate file size ───────────────────────────────────────
    file_bytes = await resume.read()
    size_mb = len(file_bytes) / (1024 * 1024)
    if size_mb > MAX_FILE_SIZE_MB:
        raise HTTPException(
            status_code=400,
            detail=f"File too large ({size_mb:.1f} MB). Max allowed is {MAX_FILE_SIZE_MB} MB.",
        )

    # ── Validate JD text ─────────────────────────────────────────
    if not job_description or len(job_description.strip()) < 50:
        raise HTTPException(
            status_code=400,
            detail="Job description seems too short. Please paste the full JD.",
        )

    # ── Extract text from PDF ────────────────────────────────────
    try:
        resume_text = extract_text_from_pdf(file_bytes)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    # ── Call Gemini for scoring ───────────────────────────────────
    try:
        result = await score_resume(resume_text, job_description)
    except ValueError as e:
        raise HTTPException(status_code=502, detail=f"AI scoring failed: {e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Unexpected error: {e}")

    return result
