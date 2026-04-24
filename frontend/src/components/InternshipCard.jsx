import React from "react";
import { MapPin, Clock, IndianRupee, Bookmark, BookmarkCheck, ArrowUpRight, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import MatchBadge from "./MatchBadge";
import { matchScore } from "../lib/mockData";
import { motion } from "framer-motion";

export default function InternshipCard({ internship, onClick }) {
  const { user, saved, toggleSave } = useApp();
  const nav = useNavigate();
  const score = user ? matchScore(user.skills, internship.skills_required) : 0;
  const isSaved = saved.includes(internship.id);

  const handleClick = () => {
    if (onClick) return onClick(internship);
    nav(`/internship/${internship.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleClick}
      data-testid={`internship-card-${internship.id}`}
      className="group cursor-pointer bg-card border border-border rounded-xl p-5 card-hover flex flex-col gap-4 relative"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center overflow-hidden border border-border shrink-0">
            {internship.logo ? (
              <img src={internship.logo} alt={internship.company} className="w-8 h-8 object-contain"
                onError={(e) => { e.currentTarget.style.display = "none"; }} />
            ) : (
              <Building2 className="w-5 h-5 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">{internship.title}</h3>
            <p className="text-sm text-muted-foreground truncate">{internship.company}</p>
          </div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); toggleSave(internship.id); }}
          data-testid={`save-btn-${internship.id}`}
          className="p-1.5 rounded-md hover:bg-secondary transition-colors shrink-0 cursor-pointer"
          aria-label="Save internship"
        >
          {isSaved ? (
            <BookmarkCheck className="w-5 h-5 text-primary fill-primary" />
          ) : (
            <Bookmark className="w-5 h-5 text-muted-foreground" />
          )}
        </button>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {user && <MatchBadge score={score} />}
        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground font-medium border border-border">
          {internship.domain}
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 font-medium border border-indigo-100 dark:border-indigo-900">
          {internship.platform}
        </span>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{internship.location} • {internship.type}</span>
        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{internship.duration_months} mo</span>
        <span className="flex items-center gap-1.5 font-semibold text-foreground">
          <IndianRupee className="w-4 h-4" />₹{internship.stipend.toLocaleString()}/mo
        </span>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3 mt-auto">
        <span className="text-xs text-muted-foreground">Posted {internship.posted_days_ago}d ago</span>
        <span className="text-xs font-semibold text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
          View details <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.div>
  );
}