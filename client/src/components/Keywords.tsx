interface KeywordsProps {
  matched: string[];
  missing: string[];
}

export default function Keywords({ matched, missing }: KeywordsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Matched */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs font-semibold text-slate-300 font-display uppercase tracking-wider">
            Matched ({matched.length})
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {matched.slice(0, 20).map((kw) => (
            <span
              key={kw}
              className="text-xs px-2 py-0.5 rounded-full font-body"
              style={{ background: "rgba(34,197,94,0.1)", color: "#86EFAC" }}
            >
              {kw}
            </span>
          ))}
          {matched.length > 20 && (
            <span className="text-xs px-2 py-0.5 rounded-full text-slate-500" style={{ background: "rgba(255,255,255,0.05)" }}>
              +{matched.length - 20} more
            </span>
          )}
        </div>
      </div>

      {/* Missing */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-xs font-semibold text-slate-300 font-display uppercase tracking-wider">
            Missing ({missing.length})
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {missing.map((kw) => (
            <span
              key={kw}
              className="text-xs px-2 py-0.5 rounded-full font-body"
              style={{ background: "rgba(239,68,68,0.1)", color: "#FCA5A5" }}
            >
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
