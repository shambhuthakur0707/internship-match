import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Checkbox } from "../components/ui/checkbox";
import { ArrowLeft, Download, Share2, Sparkles, Video, BookOpen, GraduationCap, Hammer, ExternalLink } from "lucide-react";
import { toast } from "sonner";

const iconMap = { YouTube: Video, Docs: BookOpen, Course: GraduationCap, Project: Hammer };

export default function Roadmap() {
  const { id } = useParams();
  const nav = useNavigate();
  const { roadmaps, updateRoadmapProgress } = useApp();
  const roadmap = roadmaps[id];

  if (!roadmap) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center">
        <h2 className="font-[Outfit] text-2xl font-bold mb-2">Roadmap not found</h2>
        <p className="text-muted-foreground mb-5">Generate a roadmap from an internship detail page.</p>
        <Button onClick={() => nav("/search")}>Browse internships</Button>
      </div>
    );
  }

  const totalTasks = roadmap.weeks.reduce((a, w) => a + (w.tasks?.length || 0), 0);
  const doneTasks = roadmap.weeks.reduce((a, w) => a + Object.values(w.task_progress || {}).filter(Boolean).length, 0);
  const pct = Math.round((doneTasks / totalTasks) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="roadmap-page">
      <Button variant="ghost" onClick={() => nav(-1)} className="mb-6" data-testid="roadmap-back-btn">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back
      </Button>

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> 4-Week Roadmap
        </p>
        <h1 className="font-[Outfit] text-3xl md:text-4xl font-bold mb-2">{roadmap.title}</h1>
        <p className="text-muted-foreground">For {roadmap.company} • Created {new Date(roadmap.created_at).toLocaleDateString()}</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-[Outfit] font-bold">Your progress</h3>
          <span className="text-sm font-semibold">{pct}% • {doneTasks}/{totalTasks} tasks</span>
        </div>
        <Progress value={pct} className="h-3" data-testid="roadmap-progress" />
        <div className="flex items-center gap-2 mt-5">
          <Button variant="outline" onClick={() => toast.success("PDF coming soon!")} data-testid="download-pdf-btn">
            <Download className="w-4 h-4 mr-1.5" /> Export PDF
          </Button>
          <Button variant="outline" onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied!"); }} data-testid="share-roadmap-btn">
            <Share2 className="w-4 h-4 mr-1.5" /> Share
          </Button>
        </div>
      </div>

      <div className="relative pl-8">
        <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border" />
        {roadmap.weeks.map((w, wi) => {
          const weekDone = Object.values(w.task_progress || {}).filter(Boolean).length;
          const weekTotal = w.tasks.length;
          const weekPct = Math.round((weekDone / weekTotal) * 100);
          const isComplete = weekPct === 100;
          const isActive = !isComplete && (wi === 0 || Object.values(roadmap.weeks[wi - 1]?.task_progress || {}).filter(Boolean).length >= (roadmap.weeks[wi - 1]?.tasks.length || 1));

          return (
            <div key={wi} className="relative mb-6" data-testid={`week-${w.week}`}>
              <div className={`absolute -left-[34px] top-5 w-5 h-5 rounded-full border-4 ${isComplete ? "bg-emerald-500 border-emerald-200 dark:border-emerald-900/60" : isActive ? "bg-primary border-primary/30 animate-pulse" : "bg-muted border-secondary"}`} />
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Week {w.week}</span>
                    <h3 className="font-[Outfit] text-xl font-bold mt-1">{w.title}</h3>
                    <p className="text-sm text-muted-foreground">{w.focus}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-semibold">{weekPct}%</div>
                    <div className="text-xs text-muted-foreground">{weekDone}/{weekTotal}</div>
                  </div>
                </div>
                {w.topics?.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Topics</p>
                    <div className="flex flex-wrap gap-2">
                      {w.topics.map((t) => <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{t}</span>)}
                    </div>
                  </div>
                )}
                <div className="mb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Tasks</p>
                  <ul className="space-y-2">
                    {w.tasks.map((t, ti) => {
                      const done = w.task_progress?.[ti] || false;
                      return (
                        <li key={ti} className="flex items-start gap-2.5">
                          <Checkbox checked={done} onCheckedChange={(c) => updateRoadmapProgress(id, wi, ti, !!c)} id={`task-${wi}-${ti}`} className="mt-0.5" data-testid={`task-checkbox-${wi}-${ti}`} />
                          <label htmlFor={`task-${wi}-${ti}`} className={`text-sm cursor-pointer ${done ? "line-through text-muted-foreground" : ""}`}>{t}</label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Resources</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {w.resources.map((r, ri) => {
                      const Icon = iconMap[r.type] || BookOpen;
                      return (
                        <a key={ri} href={r.url} target="_blank" rel="noopener noreferrer" data-testid={`resource-${wi}-${ri}`}
                          className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-secondary/40 transition-all text-sm group">
                          <div className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center"><Icon className="w-4 h-4" /></div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">{r.type}</div>
                            <div className="truncate">{r.label}</div>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}