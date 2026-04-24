import React, { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { INTERNSHIPS, matchScore } from "../lib/mockData";
import InternshipCard from "../components/InternshipCard";
import FilterPanel from "../components/FilterPanel";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Search as SearchIcon, SlidersHorizontal, Inbox } from "lucide-react";

const initialFilters = { location: "", domains: [], type: "", paid: false, platforms: [], duration: [1, 6], stipend_min: 0 };

export default function Search() {
  const { user } = useApp();
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const filtered = useMemo(() => {
    let list = INTERNSHIPS.map((i) => ({ ...i, score: user ? matchScore(user.skills, i.skills_required) : 0 }));
    if (q.trim()) {
      const needle = q.toLowerCase();
      list = list.filter((i) => i.title.toLowerCase().includes(needle) || i.company.toLowerCase().includes(needle) || i.domain.toLowerCase().includes(needle) || i.skills_required.some((s) => s.toLowerCase().includes(needle)));
    }
    if (filters.location) list = list.filter((i) => i.location === filters.location);
    if (filters.domains?.length) list = list.filter((i) => filters.domains.includes(i.domain));
    if (filters.type) list = list.filter((i) => i.type === filters.type);
    if (filters.paid) list = list.filter((i) => i.stipend > 0);
    if (filters.platforms?.length) list = list.filter((i) => filters.platforms.includes(i.platform));
    if (filters.duration) list = list.filter((i) => i.duration_months >= filters.duration[0] && i.duration_months <= filters.duration[1]);
    if (filters.stipend_min) list = list.filter((i) => i.stipend >= filters.stipend_min);
    if (sort === "relevance") list.sort((a, b) => b.score - a.score);
    else if (sort === "date") list.sort((a, b) => a.posted_days_ago - b.posted_days_ago);
    else if (sort === "stipend") list.sort((a, b) => b.stipend - a.stipend);
    return list;
  }, [q, filters, sort, user]);

  const visible = filtered.slice(0, page * pageSize);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="search-page">
      <div className="mb-6">
        <h1 className="font-[Outfit] text-3xl md:text-4xl font-bold mb-1">Find your match</h1>
        <p className="text-muted-foreground">Live internships from LinkedIn, Internshala & more.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-3 mb-6 sticky top-16 bg-background/80 backdrop-blur-md z-30 py-3 -mx-4 px-4 border-b border-border">
        <div className="relative flex-1">
          <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input data-testid="search-input" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search by title, company, skill..." className="pl-9 h-11" />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="md:hidden h-11" data-testid="mobile-filter-btn">
              <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto">
            <FilterPanel filters={filters} setFilters={setFilters} onReset={() => setFilters(initialFilters)} />
          </SheetContent>
        </Sheet>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-full md:w-44 h-11" data-testid="sort-select"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">Sort: Relevance</SelectItem>
            <SelectItem value="date">Sort: Date posted</SelectItem>
            <SelectItem value="stipend">Sort: Stipend</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
        <aside className="hidden md:block sticky top-40 self-start">
          <FilterPanel filters={filters} setFilters={setFilters} onReset={() => setFilters(initialFilters)} />
        </aside>
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground" data-testid="results-count"><span className="font-semibold text-foreground">{filtered.length}</span> internships found</p>
          </div>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-xl" data-testid="empty-state">
              <Inbox className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="font-[Outfit] text-xl font-bold mb-2">No internships match your filters</h3>
              <p className="text-muted-foreground mb-4 text-center max-w-sm">Try removing some filters or broadening your search.</p>
              <Button variant="outline" onClick={() => { setQ(""); setFilters(initialFilters); }} data-testid="clear-filters-btn">Clear all</Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {visible.map((i) => <InternshipCard key={i.id} internship={i} />)}
              </div>
              {visible.length < filtered.length && (
                <div className="text-center mt-8">
                  <Button variant="outline" onClick={() => setPage((p) => p + 1)} data-testid="load-more-btn">Load more</Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}