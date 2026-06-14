# ATS Resume Scorer — Backend

FastAPI backend that scores a resume against a job description using
Gemini 2.0 Flash, returning an ATS-friendliness score (0-100) with
category breakdowns and actionable improvement tips.

## Project Structure

```
ats-scorer/
├── app/
│   ├── main.py              # FastAPI app entrypoint
│   ├── models/
│   │   └── schemas.py       # Pydantic request/response models
│   ├── routers/
│   │   └── resume.py        # /api/v1/resume/score endpoint
│   └── services/
│       ├── pdf_extractor.py # PDF text extraction (pdfplumber)
│       └── gemini_scorer.py # Gemini AI scoring logic
├── requirements.txt
├── .env.example
└── .gitignore
```

## Setup

1. **Create a virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate   # on Windows: venv\Scripts\activate
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Get a free Gemini API key**
   - Go to https://aistudio.google.com
   - Sign in with Google → "Get API Key"

4. **Configure environment**
   ```bash
   cp .env.example .env
   # then edit .env and paste your key:
   # GEMINI_API_KEY=your_actual_key
   ```

5. **Run the server**
   ```bash
   uvicorn app.main:app --reload
   ```

6. **Open the interactive docs**
   - Visit http://localhost:8000/docs
   - Try out `POST /api/v1/resume/score` directly from the browser —
     upload a PDF resume and paste a job description.

## API Reference

### `GET /`
Health check.

### `POST /api/v1/resume/score`

**Request** (multipart/form-data):
| Field | Type | Description |
|---|---|---|
| `resume` | file (PDF) | Resume file, max 5MB |
| `job_description` | text | Full job description text |

**Response** (200 OK):
```json
{
  "overall_score": 85,
  "shortlisting_probability": "High",
  "category_scores": {
    "skills_match": 90,
    "experience_relevance": 85,
    "education_match": 70,
    "keyword_density": 80,
    "ats_formatting": 95
  },
  "matched_keywords": ["Python", "REST APIs", "..."],
  "missing_keywords": ["AWS", "Kubernetes"],
  "strengths": ["Strong backend experience", "..."],
  "improvement_tips": [
    {
      "issue": "No cloud platform experience listed",
      "tip": "Add a line mentioning any AWS/GCP usage, even basic",
      "priority": "High"
    }
  ]
}
```

## Next Steps

- [ ] Build the React frontend (upload form + score dashboard)
- [ ] Add request rate limiting (free Gemini tier: 15 req/min)
- [ ] Add PostgreSQL to store scan history
- [ ] Add DOCX support (currently PDF only)
- [ ] Deploy backend (Render/Railway free tier) + frontend (Vercel)
