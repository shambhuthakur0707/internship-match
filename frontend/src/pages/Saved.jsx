import React from "react";
import { useApp } from "../context/AppContext";
import { INTERNSHIPS } from "../lib/mockData";
import InternshipCard from "../components/InternshipCard";
import { Button } from "../components/ui/button";
import { Bookmark } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Saved() {
  const { saved } = useApp();
  const nav = useNavigate();
  const list = INTERNSHIPS.filter((i) => saved.includes(i.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="saved-page">
      <h1 className="font-[Outfit] text-3xl md:text-4xl font-bold mb-2">Saved internships</h1>
      <p className="text-muted-foreground mb-8">{list.length} bookmarked {list.length === 1 ? "role" : "roles"}.</p>
      {list.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-xl">
          <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Bookmark className="w-6 h-6 text-muted-foreground" />
          </div>
          <h3 className="font-[Outfit] text-xl font-bold mb-1">Nothing saved yet</h3>
          <p className="text-muted-foreground mb-5 text-center max-w-sm">Bookmark internships you're interested in — they'll appear here.</p>
          <Button onClick={() => nav("/search")} className="bg-primary hover:bg-primary/90" data-testid="browse-btn">Browse internships</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {list.map((i) => <InternshipCard key={i.id} internship={i} />)}
        </div>
      )}
    </div>
  );
}