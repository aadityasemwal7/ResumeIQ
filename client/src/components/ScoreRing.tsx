import { useEffect, useState } from "react";

interface ScoreRingProps {
  score: number;
  probability: string;
}

export default function ScoreRing({ score, probability }: ScoreRingProps) {
  const [displayed, setDisplayed] = useState(0);
  const radius = 50;
  const circumference = 2 * Math.PI * radius; // ~314
  const offset = circumference - (score / 100) * circumference;

  // Count-up effect
  useEffect(() => {
    
    const duration = 1400;
    const step = (timestamp: number, startTime: number) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(eased * score));
      if (progress < 1) requestAnimationFrame((t) => step(t, startTime));
    };
    requestAnimationFrame((t) => step(t, t));
  }, [score]);

  const probabilityColor =
    probability === "High"
      ? "#22C55E"
      : probability === "Medium"
      ? "#F59E0B"
      : "#EF4444";

  const scoreColor =
    score >= 75 ? "#22C55E" : score >= 50 ? "#F59E0B" : "#EF4444";

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Ring */}
      <div className="relative" style={{ width: 180, height: 180 }}>
        <svg
          width="180"
          height="180"
          viewBox="0 0 120 120"
          style={{ transform: "rotate(-90deg)" }}
        >
          {/* Track */}
          <circle
            cx="60" cy="60" r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="8"
          />
          {/* Gradient def */}
          <defs>
            <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          {/* Fill */}
          <circle
            cx="60" cy="60" r={radius}
            fill="none"
            stroke="url(#ring-grad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="score-ring"
            style={{
              transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)",
            }}
          />
        </svg>
        {/* Score number overlay */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ transform: "none" }}
        >
          <span
            className="font-display font-bold"
            style={{ fontSize: 42, lineHeight: 1, color: scoreColor }}
          >
            {displayed}
          </span>
          <span className="text-xs text-slate-400 mt-1 font-body">out of 100</span>
        </div>
      </div>

      {/* Label */}
      <div className="text-center">
        <div className="text-sm text-slate-400 mb-1">ATS Score</div>
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
          style={{ background: `${probabilityColor}18`, color: probabilityColor }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: probabilityColor }}
          />
          {probability} shortlisting probability
        </div>
      </div>
    </div>
  );
}
