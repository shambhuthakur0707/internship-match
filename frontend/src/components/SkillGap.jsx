import React from "react";
import { Check, X } from "lucide-react";
import { skillOverlap } from "../lib/mockData";
import { useApp } from "../context/AppContext";

export default function SkillGap({ required }) {
  const { user } = useApp();
  if (!user) return null;
  const { matched, missing } = skillOverlap(user.skills, required);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="skill-gap-panel">
      <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-xl p-5">
        <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Check className="w-4 h-4" /> You have ({matched.length})
        </h4>
        {matched.length === 0 && <p className="text-sm text-muted-foreground">None of the required skills matched yet.</p>}
        <div className="flex flex-wrap gap-2">
          {matched.map((s) => (
            <span key={s} data-testid={`matched-skill-${s}`} className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 font-medium">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-xl p-5">
        <h4 className="text-sm font-bold text-rose-800 dark:text-rose-300 uppercase tracking-wider mb-3 flex items-center gap-2">
          <X className="w-4 h-4" /> You need ({missing.length})
        </h4>
        {missing.length === 0 && <p className="text-sm text-muted-foreground">You already have all the required skills!</p>}
        <div className="flex flex-wrap gap-2">
          {missing.map((s) => (
            <span key={s} data-testid={`missing-skill-${s}`} className="text-xs px-2.5 py-1 rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 font-medium">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}