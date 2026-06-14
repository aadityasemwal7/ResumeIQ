import type { ImprovementTip, Priority } from "../types";

interface TipsProps {
  tips: ImprovementTip[];
}

const PRIORITY_STYLE: Record<Priority, { bg: string; text: string; label: string }> = {
  High:   { bg: "rgba(239,68,68,0.12)",   text: "#EF4444", label: "High" },
  Medium: { bg: "rgba(245,158,11,0.12)",  text: "#F59E0B", label: "Med" },
  Low:    { bg: "rgba(34,197,94,0.12)",   text: "#22C55E", label: "Low" },
};

export default function ImprovementTips({ tips }: TipsProps) {
  return (
    <div className="flex flex-col gap-3">
      {tips.map((tip, i) => {
        const p = PRIORITY_STYLE[tip.priority];
        return (
          <div
            key={i}
            className="glass rounded-xl p-4"
            style={{ borderLeft: `3px solid ${p.text}` }}
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <span className="text-sm font-medium text-slate-200 font-body leading-snug">
                {tip.issue}
              </span>
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 font-display"
                style={{ background: p.bg, color: p.text }}
              >
                {p.label}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-body leading-relaxed">{tip.tip}</p>
          </div>
        );
      })}
    </div>
  );
}
