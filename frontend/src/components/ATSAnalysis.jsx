import React from "react";
import { AlertCircle, CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Progress } from "./ui/progress";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 }
};

function ScoreCircle({ score }) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 80 ? "text-emerald-500" : score >= 60 ? "text-amber-500" : "text-rose-500";

  return (
    <div className="relative w-32 h-32">
      <svg className="transform -rotate-90" width="128" height="128">
        <circle
          cx="64"
          cy="64"
          r="45"
          strokeWidth="6"
          stroke="hsl(var(--secondary))"
          fill="none"
        />
        <circle
          cx="64"
          cy="64"
          r="45"
          strokeWidth="6"
          stroke="currentColor"
          fill="none"
          className={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-bold text-3xl text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">ATS Score</span>
      </div>
    </div>
  );
}

export default function ATSAnalysis({ analysis }) {
  if (!analysis) return null;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Main Score */}
      <motion.div
        variants={item}
        className="bg-card border border-border rounded-xl p-8 flex flex-col items-center gap-6"
      >
        <div className="flex flex-col items-center gap-4">
          <ScoreCircle score={analysis.score} />
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Overall ATS Compatibility</p>
            <p className="text-lg font-semibold text-foreground">
              {analysis.score >= 80
                ? "Excellent"
                : analysis.score >= 60
                ? "Good"
                : "Needs Improvement"}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {analysis.metrics.map((metric, idx) => (
          <motion.div
            key={idx}
            variants={item}
            className="bg-card border border-border rounded-xl p-5"
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <p className="text-sm font-semibold text-foreground">{metric.label}</p>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  metric.status === "good"
                    ? "bg-emerald-500/10 text-emerald-600"
                    : metric.status === "warning"
                    ? "bg-amber-500/10 text-amber-600"
                    : "bg-rose-500/10 text-rose-600"
                }`}
              >
                {metric.status === "good" && <CheckCircle2 className="w-4 h-4" />}
                {metric.status === "warning" && <AlertTriangle className="w-4 h-4" />}
                {metric.status === "error" && <AlertCircle className="w-4 h-4" />}
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Skills Analysis */}
      <motion.div variants={item} className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Skills Analysis
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-foreground">Found Keywords</p>
              <span className="text-sm text-muted-foreground">{analysis.foundSkills.length}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {analysis.foundSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-emerald-500/10 text-emerald-700 text-xs font-semibold rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-foreground">Missing Keywords</p>
              <span className="text-sm text-muted-foreground">{analysis.missingSkills.length}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {analysis.missingSkills.slice(0, 8).map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-rose-500/10 text-rose-700 text-xs font-semibold rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Detailed Breakdown */}
      <motion.div variants={item} className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Detailed Breakdown</h3>
        <div className="space-y-5">
          {analysis.breakdown.map((item, idx) => (
            <div key={idx}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-foreground">{item.category}</p>
                <span className="text-sm font-bold text-primary">{item.score}%</span>
              </div>
              <Progress value={item.score} className="h-2" />
              {item.feedback && (
                <p className="text-xs text-muted-foreground mt-2">{item.feedback}</p>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recommendations */}
      <motion.div variants={item} className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recommendations</h3>
        <ul className="space-y-3">
          {analysis.recommendations.map((rec, idx) => (
            <li key={idx} className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <p className="text-sm text-muted-foreground">{rec}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
