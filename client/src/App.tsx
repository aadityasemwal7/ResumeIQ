import { useState, useRef } from "react";
import type { DragEvent, ChangeEvent } from "react";
import axios from "axios";
import type { ATSScoreResponse } from "./types";
import ScoreRing from "./components/ScoreRing";
import CategoryBars from "./components/CategoryBars";
import ImprovementTips from "./components/ImprovementTips";
import Keywords from "./components/Keywords";
import AnalysisLoader from "./components/AnalysisLoader";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ATSScoreResponse | null>(null);
  const [drag, setDrag] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  function handleFile(f: File) {
    if (f.type !== "application/pdf") {
      setError("Only PDF files are supported.");
      return;
    }
    setFile(f);
    setError("");
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }

  function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  }

  async function handleSubmit() {
    if (!file || !jd.trim()) {
      setError("Please upload a resume PDF and paste the job description.");
      return;
    }
    if (jd.trim().length < 50) {
      setError("Job description is too short — paste the full JD.");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    const form = new FormData();
    form.append("resume", file);
    form.append("job_description", jd);
    try {
      const { data } = await axios.post<ATSScoreResponse>(
        `${API_URL}/api/v1/resume/score`,
        form,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setResult(data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: unknown) {
      const msg =
        axios.isAxiosError(err)
          ? err.response?.data?.detail || "Something went wrong. Is the backend running?"
          : "Unexpected error.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setFile(null);
    setJd("");
    setResult(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen" style={{ background: "#0A0F1E" }}>
      {/* Navbar */}
      <nav className="border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-display font-bold text-lg gradient-text">ResumeIQ</span>
          <span className="text-xs text-slate-500 font-body">Powered by Gemini 2.5 Flash</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12 text-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6 font-body"
          style={{ background: "rgba(37,99,235,0.12)", color: "#93C5FD" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          AI-powered ATS resume analysis
        </div>
        <h1
          className="font-display font-bold mb-4 leading-none"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
        >
          Know your{" "}
          <span className="gradient-text">shortlisting chances</span>
          <br />before you apply.
        </h1>
        <p className="text-slate-400 font-body max-w-xl mx-auto" style={{ fontSize: "1.05rem" }}>
          Upload your resume, paste the job description — get an ATS score, keyword
          analysis, and specific tips to improve it in seconds.
        </p>
      </section>

      {/* Upload form / Loader */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        {loading ? (
          <div className="glass rounded-2xl glow-blue">
            <AnalysisLoader />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* PDF Upload */}
              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display block mb-3">
                  Resume PDF
                </label>
                <div
                  className={`upload-zone glass rounded-2xl p-8 text-center cursor-pointer border-2 border-dashed ${drag ? "drag-over" : ""}`}
                  style={{ borderColor: file ? "#2563EB" : "rgba(255,255,255,0.1)", minHeight: 200 }}
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={onDrop}
                >
                  <input ref={fileRef} type="file" accept=".pdf" className="hidden" onChange={onFileChange} />
                  {file ? (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(37,99,235,0.15)" }}>
                        <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200 font-body">{file.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{(file.size / 1024).toFixed(0)} KB · PDF</p>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="text-xs text-slate-500 hover:text-red-400 transition-colors">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}>
                        <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-300 font-body">Drop your resume here</p>
                        <p className="text-xs text-slate-500 mt-1">or click to browse · PDF only · max 5MB</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* JD Textarea */}
              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display block mb-3">
                  Job Description
                </label>
                <textarea
                  className="w-full glass rounded-2xl p-4 text-sm text-slate-200 font-body resize-none outline-none focus:border-blue-500 transition-colors"
                  style={{ minHeight: 200, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  placeholder="Paste the full job description here..."
                  value={jd}
                  onChange={(e) => setJd(e.target.value)}
                />
                <p className="text-xs text-slate-600 mt-1.5 font-body">
                  {jd.trim().length} characters {jd.trim().length < 50 && jd.length > 0 && "· needs at least 50"}
                </p>
              </div>
            </div>

            {error && (
              <div className="mt-4 px-4 py-3 rounded-xl text-sm font-body" style={{ background: "rgba(239,68,68,0.1)", color: "#FCA5A5", border: "1px solid rgba(239,68,68,0.2)" }}>
                {error}
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <button
                onClick={handleSubmit}
                disabled={!file || jd.trim().length < 50}
                className="px-10 py-3.5 rounded-xl font-display font-semibold text-sm text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)" }}
              >
                Analyze Resume →
              </button>
            </div>
          </>
        )}
      </section>

      {/* Results */}
      {result && (
        <section ref={resultsRef} className="max-w-5xl mx-auto px-6 pb-24 slide-in">
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
            <span className="text-xs font-display font-semibold text-slate-500 uppercase tracking-widest">Analysis Results</span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center glow-blue">
              <ScoreRing score={result.overall_score} probability={result.shortlisting_probability} />
            </div>
            <div className="glass rounded-2xl p-6 lg:col-span-2">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display mb-5">Category Breakdown</h3>
              <CategoryBars scores={result.category_scores} />
            </div>
          </div>

          <div className="glass rounded-2xl p-6 mb-6">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display mb-5">Keyword Analysis</h3>
            <Keywords matched={result.matched_keywords} missing={result.missing_keywords} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="glass rounded-2xl p-6">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display mb-4">Strengths</h3>
              <ul className="flex flex-col gap-2.5">
                {result.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 font-body">
                    <span className="text-green-400 mt-0.5 shrink-0">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display mb-4">Improvement Tips</h3>
              <ImprovementTips tips={result.improvement_tips} />
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleReset}
              className="px-8 py-3 rounded-xl text-sm font-display font-semibold text-slate-300 transition-colors"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              ← Analyze another resume
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
