import React from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import InternshipCard from "../components/InternshipCard";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Bookmark, BookOpen, Eye, Target, Sparkles, ArrowRight, Clock, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

function StatCard({ icon: Icon, label, value, trend, testId }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3" data-testid={testId}>
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <Icon className="w-5 h-5" />
        </div>
        {trend && <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1"><TrendingUp className="w-3 h-3" />{trend}</span>}
      </div>
      <div>
        <div className="font-[Outfit] text-3xl font-black">{value}</div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mt-1">{label}</div>
      </div>
    </motion.div>
  );
}

function CompletenessRing({ pct }) {
  const c = 2 * Math.PI * 40;
  return (
    <div className="relative w-24 h-24">
      <svg className="transform -rotate-90" width="96" height="96">
        <circle cx="48" cy="48" r="40" strokeWidth="8" stroke="hsl(var(--secondary))" fill="none" />
        <circle cx="48" cy="48" r="40" strokeWidth="8" stroke="hsl(var(--primary))" fill="none"
          strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-[Outfit] text-2xl font-black">{pct}%</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, saved, activity, recommendations, roadmaps } = useApp();
  const nav = useNavigate();
  if (!user) { nav("/auth"); return null; }

  const completeness = Math.min(100,
    (user.name ? 20 : 0) + (user.college ? 15 : 0) +
    (user.skills?.length >= 3 ? 25 : (user.skills?.length || 0) * 8) +
    (user.bio ? 15 : 0) + (user.location ? 15 : 0) + 10
  );
  const activeRoadmaps = Object.values(roadmaps || {}).filter(r => r && r.weeks);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12" data-testid="dashboard-page">
      <div className="mb-10">
        <div className="flex items-baseline justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2">Dashboard</p>
            <h1 className="font-[Outfit] text-3xl md:text-4xl font-bold">Welcome back, {user.name?.split(" ")[0] || "friend"} 👋</h1>
            <p className="text-muted-foreground mt-1">Here's what's happening with your matches today.</p>
          </div>
          <Button onClick={() => nav("/search")} data-testid="dashboard-search-btn" className="bg-primary hover:bg-primary/90">
            Browse internships <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-10">
        <StatCard icon={Target} label="Top Matches" value={recommendations.filter(r => r.score >= 75).length} trend="+12%" testId="stat-matches" />
        <StatCard icon={Bookmark} label="Saved" value={saved.length} testId="stat-saved" />
        <StatCard icon={Eye} label="Recently Viewed" value={activity.filter(a => a.action === "viewed").length} testId="stat-viewed" />
        <StatCard icon={BookOpen} label="Roadmaps" value={activeRoadmaps.length} testId="stat-roadmaps" />
      </div>

      <section className="mb-12" data-testid="top-picks-section">
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1">Recommended for you</div>
            <h2 className="font-[Outfit] text-2xl md:text-3xl font-bold">Top picks by Agentic AI</h2>
          </div>
          <Button variant="ghost" onClick={() => nav("/search")} data-testid="view-all-btn">View all <ArrowRight className="w-4 h-4 ml-1" /></Button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scroll-hidden snap-x">
          {recommendations.slice(0, 8).map((i) => (
            <div key={i.id} className="min-w-[320px] max-w-[340px] snap-start"><InternshipCard internship={i} /></div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6" data-testid="completeness-card">
          <h3 className="font-[Outfit] text-lg font-bold mb-4">Profile completeness</h3>
          <div className="flex items-center gap-5">
            <CompletenessRing pct={completeness} />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-3">{completeness >= 90 ? "Your profile shines! ✨" : "Complete your profile to get better matches."}</p>
              <Button size="sm" variant="outline" onClick={() => nav("/settings")} data-testid="improve-profile-btn">Improve profile</Button>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 lg:col-span-2" data-testid="activity-card">
          <h3 className="font-[Outfit] text-lg font-bold mb-4">Recent activity</h3>
          {activity.length === 0 ? (
            <div className="py-10 text-center">
              <div className="w-14 h-14 rounded-full bg-secondary mx-auto flex items-center justify-center mb-3"><Clock className="w-6 h-6 text-muted-foreground" /></div>
              <p className="text-sm text-muted-foreground">Your recent internship views will appear here.</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {activity.slice(0, 6).map((a) => (
                <li key={a.id} className="flex items-center justify-between text-sm py-2 border-b border-border last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-md flex items-center justify-center ${a.action === "saved" ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"}`}>
                      {a.action === "saved" ? <Bookmark className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{a.title}</div>
                      <div className="text-xs text-muted-foreground">{a.company} • {a.action}</div>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{new Date(a.ts).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {activeRoadmaps.length > 0 && (
        <section className="mt-10">
          <h2 className="font-[Outfit] text-2xl font-bold mb-5">Your active roadmaps</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {activeRoadmaps.map((rm) => {
              const total = rm.weeks.reduce((a, w) => a + (w.tasks?.length || 4), 0);
              const done = rm.weeks.reduce((a, w) => a + Object.values(w.task_progress || {}).filter(Boolean).length, 0);
              return (
                <div key={rm.id} className="bg-card border border-border rounded-xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div><p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Roadmap for</p>
                      <h3 className="font-[Outfit] text-lg font-bold">{rm.title}</h3></div>
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <Progress value={Math.round((done / total) * 100)} className="h-2 mb-2" />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{done} of {total} tasks</span>
                    <Button size="sm" variant="ghost" onClick={() => nav(`/roadmap/${rm.id}`)}>Resume <ArrowRight className="w-3.5 h-3.5 ml-1" /></Button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}