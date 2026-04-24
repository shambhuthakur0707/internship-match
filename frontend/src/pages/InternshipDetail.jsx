import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { INTERNSHIPS, matchScore, skillOverlap, generateRoadmap } from "../lib/mockData";
import MatchBadge from "../components/MatchBadge";
import SkillGap from "../components/SkillGap";
import { Button } from "../components/ui/button";
import { ArrowLeft, MapPin, Clock, IndianRupee, ExternalLink, Bookmark, BookmarkCheck, Sparkles, Building2 } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function InternshipDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user, saved, toggleSave, logActivity, setRoadmap } = useApp();
  const internship = INTERNSHIPS.find((i) => i.id === id);

  if (!internship) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center">
        <h2 className="font-[Outfit] text-2xl font-bold mb-2">Internship not found</h2>
        <Button onClick={() => nav("/search")}>Browse internships</Button>
      </div>
    );
  }

  const score = user ? matchScore(user.skills, internship.skills_required) : 0;
  const isSaved = saved.includes(internship.id);
  const { missing } = user ? skillOverlap(user.skills, internship.skills_required) : { missing: [] };

  const handleGenerateRoadmap = () => {
    if (missing.length === 0) { toast.info("You already have all required skills!"); return; }
    const weeks = generateRoadmap(missing);
    const rmId = internship.id;
    setRoadmap(rmId, { id: rmId, title: internship.title, company: internship.company, weeks, created_at: new Date().toISOString() });
    toast.success("Roadmap generated!");
    nav(`/roadmap/${rmId}`);
  };

  React.useEffect(() => {
    if (user) logActivity("viewed", internship);
  }, [id]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="internship-detail-page">
      <Button variant="ghost" onClick={() => nav(-1)} className="mb-6" data-testid="detail-back-btn">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back
      </Button>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center overflow-hidden border border-border shrink-0">
              {internship.logo ? (
                <img src={internship.logo} alt={internship.company} className="w-10 h-10 object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              ) : <Building2 className="w-6 h-6 text-muted-foreground" />}
            </div>
            <div>
              <h1 className="font-[Outfit] text-2xl md:text-3xl font-bold">{internship.title}</h1>
              <p className="text-muted-foreground text-lg">{internship.company}</p>
            </div>
          </div>
          <button onClick={() => toggleSave(internship.id)} className="p-2 rounded-lg hover:bg-secondary transition-colors cursor-pointer" data-testid="detail-save-btn">
            {isSaved ? <BookmarkCheck className="w-6 h-6 text-primary fill-primary" /> : <Bookmark className="w-6 h-6 text-muted-foreground" />}
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          {user && <MatchBadge score={score} size="lg" />}
          <span className="text-sm px-3 py-1 rounded-full bg-secondary font-medium border border-border">{internship.domain}</span>
          <span className="text-sm px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 font-medium border border-indigo-100 dark:border-indigo-900">{internship.platform}</span>
          <span className="text-sm px-3 py-1 rounded-full bg-secondary font-medium border border-border">{internship.type}</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4 text-muted-foreground" /> {internship.location}</div>
          <div className="flex items-center gap-2 text-sm"><Clock className="w-4 h-4 text-muted-foreground" /> {internship.duration_months} months</div>
          <div className="flex items-center gap-2 text-sm font-semibold"><IndianRupee className="w-4 h-4" /> ₹{internship.stipend.toLocaleString()}/mo</div>
          <div className="text-sm text-muted-foreground">Posted {internship.posted_days_ago}d ago</div>
        </div>

        <div className="mb-6">
          <h3 className="font-[Outfit] text-lg font-bold mb-2">Description</h3>
          <p className="text-muted-foreground leading-relaxed">{internship.description}</p>
        </div>

        <div className="mb-6">
          <h3 className="font-[Outfit] text-lg font-bold mb-2">Responsibilities</h3>
          <ul className="space-y-2">
            {internship.responsibilities.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" /> {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-[Outfit] text-lg font-bold mb-2">Required Skills</h3>
          <div className="flex flex-wrap gap-2">
            {internship.skills_required.map((s) => (
              <span key={s} className="text-sm px-3 py-1 rounded-full bg-secondary font-medium border border-border">{s}</span>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-[Outfit] text-lg font-bold mb-2">Perks</h3>
          <div className="flex flex-wrap gap-2">
            {internship.perks.map((p) => (
              <span key={p} className="text-sm px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">{p}</span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button asChild className="bg-primary hover:bg-primary/90">
            <a href={internship.apply_url} target="_blank" rel="noopener noreferrer" data-testid="apply-btn">
              Apply now <ExternalLink className="w-4 h-4 ml-1.5" />
            </a>
          </Button>
          {missing.length > 0 && (
            <Button variant="outline" onClick={handleGenerateRoadmap} data-testid="generate-roadmap-btn">
              <Sparkles className="w-4 h-4 mr-1.5" /> Generate prep roadmap
            </Button>
          )}
        </div>
      </div>

      {user && <SkillGap required={internship.skills_required} />}
    </motion.div>
  );
}