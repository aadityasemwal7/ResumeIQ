"""
ATS Resume Scorer — FastAPI entrypoint

Run locally:
    uvicorn app.main:app --reload

Then visit:
    http://localhost:8000/docs   (Swagger UI — auto-generated)
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import resume
from app.models.schemas import HealthResponse

app = FastAPI(
    title="ATS Resume Scorer API",
    description="Upload a resume + job description, get an AI-powered ATS-friendliness score.",
    version="0.1.0",
)

# ── CORS — allows React frontend (running on a different port) to call this API ──
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten this to your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routes ─────────────────────────────────────────────────────────
app.include_router(resume.router)


@app.get("/", response_model=HealthResponse, tags=["health"])
def health_check():
    return HealthResponse(status="ok", message="ATS Resume Scorer API is running")
