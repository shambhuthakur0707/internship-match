import React from "react";
import { DOMAINS, PLATFORMS, LOCATIONS } from "../lib/mockData";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";
import { RotateCcw } from "lucide-react";

export default function FilterPanel({ filters, setFilters, onReset }) {
  const toggleArr = (key, value) => {
    setFilters((f) => {
      const curr = f[key] || [];
      return { ...f, [key]: curr.includes(value) ? curr.filter((v) => v !== value) : [...curr, value] };
    });
  };

  return (
    <div className="space-y-6" data-testid="filter-panel">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-base">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onReset} data-testid="reset-filters-btn">
          <RotateCcw className="w-3.5 h-3.5 mr-1" /> Reset
        </Button>
      </div>

      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">Location</Label>
        <Select value={filters.location || "all"} onValueChange={(v) => setFilters((f) => ({ ...f, location: v === "all" ? "" : v }))}>
          <SelectTrigger data-testid="location-select"><SelectValue placeholder="Any location" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any location</SelectItem>
            {LOCATIONS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">Domain</Label>
        <div className="space-y-2 max-h-44 overflow-y-auto pr-1 scroll-hidden">
          {DOMAINS.map((d) => (
            <label key={d} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition-colors">
              <Checkbox
                checked={filters.domains?.includes(d) || false}
                onCheckedChange={() => toggleArr("domains", d)}
                data-testid={`filter-domain-${d.replace(/\s+/g, '-').toLowerCase()}`}
              />
              {d}
            </label>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">Internship Type</Label>
        <div className="grid grid-cols-3 gap-2">
          {["Remote", "On-site", "Hybrid"].map((t) => (
            <button
              key={t}
              onClick={() => setFilters((f) => ({ ...f, type: f.type === t ? "" : t }))}
              data-testid={`filter-type-${t.toLowerCase()}`}
              className={`text-xs py-2 rounded-md border font-medium transition-all cursor-pointer ${
                filters.type === t ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between pt-3">
          <Label className="text-sm">Paid only</Label>
          <Switch
            checked={filters.paid || false}
            onCheckedChange={(c) => setFilters((f) => ({ ...f, paid: c }))}
            data-testid="filter-paid-switch"
          />
        </div>
      </div>

      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">Platform</Label>
        <div className="space-y-2">
          {PLATFORMS.map((p) => (
            <label key={p} className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox
                checked={filters.platforms?.includes(p) || false}
                onCheckedChange={() => toggleArr("platforms", p)}
                data-testid={`filter-platform-${p.toLowerCase()}`}
              />
              {p}
            </label>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
          Duration: {filters.duration?.[0] || 1} – {filters.duration?.[1] || 6} mo
        </Label>
        <Slider
          min={1} max={6} step={1}
          value={filters.duration || [1, 6]}
          onValueChange={(v) => setFilters((f) => ({ ...f, duration: v }))}
          data-testid="duration-slider"
        />
      </div>

      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
          Min stipend: ₹{(filters.stipend_min || 0).toLocaleString()}
        </Label>
        <Input
          type="number"
          value={filters.stipend_min || ""}
          onChange={(e) => setFilters((f) => ({ ...f, stipend_min: Number(e.target.value) || 0 }))}
          placeholder="5000"
          data-testid="stipend-min-input"
        />
      </div>
    </div>
  );
}