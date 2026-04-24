import React from "react";
import { Sparkles } from "lucide-react";

export default function MatchBadge({ score, size = "sm" }) {
  let cls = "";
  if (score >= 75) {
    cls = "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900";
  } else if (score >= 50) {
    cls = "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900";
  } else {
    cls = "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900";
  }
  const sz = size === "lg" ? "text-sm px-3 py-1" : "text-xs px-2.5 py-0.5";
  return (
    <span
      data-testid={`match-badge-${score}`}
      className={`inline-flex items-center gap-1.5 rounded-full border font-bold ${cls} ${sz}`}
    >
      <Sparkles className="w-3 h-3" strokeWidth={2.5} />
      {score}% match
    </span>
  );
}
