import { useState, useEffect } from "react";

const STEPS = [
  { label: "Extracting text from resume", icon: "📄", duration: 2000 },
  { label: "Parsing job description", icon: "📋", duration: 2000 },
  { label: "Matching keywords & skills", icon: "🔍", duration: 3000 },
  { label: "Scoring with Gemini AI", icon: "✨", duration: 4000 },
  { label: "Generating improvement tips", icon: "💡", duration: 3000 },
];

export default function AnalysisLoader() {
  const [activeStep, setActiveStep] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  // Cycle through steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < STEPS.length - 1) return prev + 1;
        return prev; // Stay on last step
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Elapsed timer
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-container">
      {/* Animated ring */}
      <div className="loader-ring-wrapper">
        <svg viewBox="0 0 120 120" className="loader-ring-svg">
          <defs>
            <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="4"
          />
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="url(#loaderGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="327"
            strokeDashoffset="80"
            className="loader-ring-animated"
          />
        </svg>
        <div className="loader-ring-icon">
          <span className="loader-emoji">{STEPS[activeStep].icon}</span>
        </div>
      </div>

      {/* Status text */}
      <p className="loader-status-text">
        {STEPS[activeStep].label}
        <span className="loader-dots" />
      </p>

      {/* Steps list */}
      <div className="loader-steps">
        {STEPS.map((step, i) => {
          const isDone = i < activeStep;
          const isActive = i === activeStep;
          return (
            <div
              key={i}
              className={`loader-step ${isDone ? "done" : ""} ${isActive ? "active" : ""}`}
            >
              <div className="loader-step-indicator">
                {isDone ? (
                  <svg className="loader-check" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : isActive ? (
                  <div className="loader-step-pulse" />
                ) : (
                  <div className="loader-step-dot" />
                )}
              </div>
              <span className="loader-step-label">{step.label}</span>
            </div>
          );
        })}
      </div>

      {/* Elapsed time */}
      <p className="loader-elapsed">
        {elapsed}s elapsed — this usually takes 5-15 seconds
      </p>
    </div>
  );
}
