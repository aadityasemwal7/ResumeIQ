"""
Pydantic models — define the shape of data going in and out of the API.

FastAPI uses these for:
- Automatic request validation
- Automatic response serialization
- Auto-generated docs at /docs
"""

from pydantic import BaseModel, Field
from typing import List
from enum import Enum


class Priority(str, Enum):
    high = "High"
    medium = "Medium"
    low = "Low"


class ShortlistProbability(str, Enum):
    high = "High"
    medium = "Medium"
    low = "Low"


class CategoryScores(BaseModel):
    skills_match: int = Field(..., ge=0, le=100)
    experience_relevance: int = Field(..., ge=0, le=100)
    education_match: int = Field(..., ge=0, le=100)
    keyword_density: int = Field(..., ge=0, le=100)
    ats_formatting: int = Field(..., ge=0, le=100)


class ImprovementTip(BaseModel):
    issue: str
    tip: str
    priority: Priority


class ATSScoreResponse(BaseModel):
    overall_score: int = Field(..., ge=0, le=100)
    shortlisting_probability: ShortlistProbability
    category_scores: CategoryScores
    matched_keywords: List[str]
    missing_keywords: List[str]
    strengths: List[str]
    improvement_tips: List[ImprovementTip]


class HealthResponse(BaseModel):
    status: str
    message: str
