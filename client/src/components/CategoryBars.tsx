interface CategoryBarsProps {
  scores: {
    skills_match: number;
    experience_relevance: number;
    education_match: number;
    keyword_density: number;
    ats_formatting: number;
  };
}

const LABELS: Record<string, string> = {
  skills_match: "Skills Match",
  experience_relevance: "Experience Relevance",
  education_match: "Education Match",
  keyword_density: "Keyword Density",
  ats_formatting: "ATS Formatting",
};

function barColor(score: number) {
  if (score >= 75) return "linear-gradient(90deg, #16A34A, #22C55E)";
  if (score >= 50) return "linear-gradient(90deg, #B45309, #F59E0B)";
  return "linear-gradient(90deg, #B91C1C, #EF4444)";
}

export default function CategoryBars({ scores }: CategoryBarsProps) {
  return (
    <div className="flex flex-col gap-3">
      {Object.entries(scores).map(([key, value]) => (
        <div key={key}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-slate-400 font-body">{LABELS[key]}</span>
            <span className="text-xs font-semibold font-display" style={{
              color: value >= 75 ? "#22C55E" : value >= 50 ? "#F59E0B" : "#EF4444"
            }}>
              {value}
            </span>
          </div>
          <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div
              className="h-1.5 rounded-full bar-fill"
              style={{
                width: `${value}%`,
                background: barColor(value),
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
