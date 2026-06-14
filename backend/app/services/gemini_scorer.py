"""
Service: send resume + JD text to Gemini 2.0 Flash and get back
a structured ATS score as JSON.

Uses the new unified `google-genai` SDK.
"""

import os
import json
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError(
        "GEMINI_API_KEY not set. Copy .env.example to .env and add your key "
        "from https://aistudio.google.com"
    )

client = genai.Client(api_key=GEMINI_API_KEY)

MODEL_NAME = "gemini-2.5-flash"

SCORING_PROMPT_TEMPLATE = """You are an expert ATS (Applicant Tracking System) and technical recruiter.
Analyze the following RESUME against the JOB DESCRIPTION and return ONLY a valid JSON object
(no markdown, no preamble, no code fences) with this exact structure:

{{
  "overall_score": <integer 0-100>,
  "shortlisting_probability": "<Low|Medium|High>",
  "category_scores": {{
    "skills_match": <integer 0-100>,
    "experience_relevance": <integer 0-100>,
    "education_match": <integer 0-100>,
    "keyword_density": <integer 0-100>,
    "ats_formatting": <integer 0-100>
  }},
  "matched_keywords": ["keyword1", "keyword2"],
  "missing_keywords": ["keyword1", "keyword2"],
  "strengths": ["strength1", "strength2"],
  "improvement_tips": [
    {{
      "issue": "short description of the gap",
      "tip": "specific actionable fix",
      "priority": "High|Medium|Low"
    }}
  ]
}}

Scoring guidelines:
- skills_match: percentage overlap between resume skills and JD required/preferred skills
- experience_relevance: how well past roles/projects align with JD responsibilities
- education_match: does education meet stated requirements (degree, percentage, year)
- keyword_density: presence of JD-specific terminology naturally used in the resume
- ats_formatting: penalize if resume structure suggests tables, columns, images, or unusual layout that an ATS parser might struggle with
- overall_score: a weighted, realistic estimate of shortlisting chances
- improvement_tips: provide 3 to 6 specific, actionable tips. Avoid generic advice such as "tailor your resume" — be specific, e.g. "Add 'Kubernetes' near your Docker mention since the JD requires container orchestration experience"

RESUME:
\"\"\"
{resume_text}
\"\"\"

JOB DESCRIPTION:
\"\"\"
{jd_text}
\"\"\"
"""


async def score_resume(resume_text: str, jd_text: str) -> dict:
    """
    Calls Gemini 2.0 Flash with the resume + JD and returns
    a parsed dict matching ATSScoreResponse schema.
    """
    prompt = SCORING_PROMPT_TEMPLATE.format(
        resume_text=resume_text,
        jd_text=jd_text,
    )

    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=0.3,
            response_mime_type="application/json",
        ),
    )

    try:
        result = json.loads(response.text)
    except json.JSONDecodeError as e:
        raise ValueError(f"Gemini returned invalid JSON: {e}\nRaw response: {response.text}")

    return result