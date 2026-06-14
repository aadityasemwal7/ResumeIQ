export type Priority = "High" | "Medium" | "Low";
export type ShortlistProbability = "High" | "Medium" | "Low";

export interface CategoryScores {
  skills_match: number;
  experience_relevance: number;
  education_match: number;
  keyword_density: number;
  ats_formatting: number;
}

export interface ImprovementTip {
  issue: string;
  tip: string;
  priority: Priority;
}

export interface ATSScoreResponse {
  overall_score: number;
  shortlisting_probability: ShortlistProbability;
  category_scores: CategoryScores;
  matched_keywords: string[];
  missing_keywords: string[];
  strengths: string[];
  improvement_tips: ImprovementTip[];
}
