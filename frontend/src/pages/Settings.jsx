import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Switch } from "../components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { ALL_SKILLS, DOMAINS, LOCATIONS } from "../lib/mockData";
import { X, Save, Bell, User as UserIcon, Heart, Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function Settings() {
  const { user, updateUser } = useApp();
  const [form, setForm] = useState(user || {});
  const [skillInput, setSkillInput] = useState("");
  const [alerts, setAlerts] = useState({ email: true, in_app: true });

  if (!user) return null;

  const save = () => { updateUser(form); toast.success("Profile updated!"); };
  const addSkill = (s) => { const v = s.trim(); if (!v || form.skills?.includes(v)) return; setForm({ ...form, skills: [...(form.skills || []), v] }); setSkillInput(""); };
  const toggleArr = (key, val) => { const arr = form[key] || []; setForm({ ...form, [key]: arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val] }); };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="settings-page">
      <h1 className="font-[Outfit] text-3xl md:text-4xl font-bold mb-8">Profile & Settings</h1>
      <Tabs defaultValue="profile">
        <TabsList className="mb-6">
          <TabsTrigger value="profile" data-testid="tab-profile"><UserIcon className="w-4 h-4 mr-1.5" />Profile</TabsTrigger>
          <TabsTrigger value="skills" data-testid="tab-skills"><Sparkles className="w-4 h-4 mr-1.5" />Skills</TabsTrigger>
          <TabsTrigger value="prefs" data-testid="tab-prefs"><Heart className="w-4 h-4 mr-1.5" />Preferences</TabsTrigger>
          <TabsTrigger value="alerts" data-testid="tab-alerts"><Bell className="w-4 h-4 mr-1.5" />Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20"><AvatarImage src={form.avatar} /><AvatarFallback>{form.name?.[0]}</AvatarFallback></Avatar>
              <div><p className="font-[Outfit] text-xl font-bold">{form.name}</p><p className="text-sm text-muted-foreground">{form.email}</p></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label className="mb-1.5 block">Full name</Label><Input value={form.name || ""} onChange={(e) => setForm({...form, name: e.target.value})} data-testid="settings-name" /></div>
              <div><Label className="mb-1.5 block">College</Label><Input value={form.college || ""} onChange={(e) => setForm({...form, college: e.target.value})} data-testid="settings-college" /></div>
              <div><Label className="mb-1.5 block">Year</Label><Input value={form.year || ""} onChange={(e) => setForm({...form, year: e.target.value})} data-testid="settings-year" /></div>
              <div><Label className="mb-1.5 block">Location</Label><Input value={form.location || ""} onChange={(e) => setForm({...form, location: e.target.value})} data-testid="settings-location" /></div>
            </div>
            <div><Label className="mb-1.5 block">Bio</Label><Textarea value={form.bio || ""} onChange={(e) => setForm({...form, bio: e.target.value})} data-testid="settings-bio" /></div>
            <Button onClick={save} data-testid="save-profile-btn"><Save className="w-4 h-4 mr-1.5" />Save changes</Button>
          </div>
        </TabsContent>

        <TabsContent value="skills">
          <div className="bg-card border border-border rounded-2xl p-6">
            <Label className="mb-1.5 block">Add a skill</Label>
            <div className="flex gap-2 mb-5">
              <Input list="set-skills" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(skillInput); } }} data-testid="settings-skill-input" />
              <datalist id="set-skills">{ALL_SKILLS.map((s) => <option key={s} value={s} />)}</datalist>
              <Button onClick={() => addSkill(skillInput)}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[100px] p-4 rounded-xl bg-secondary/40 border border-border">
              {form.skills?.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20">
                  {s} <button onClick={() => setForm({ ...form, skills: form.skills.filter(x => x !== s) })} className="cursor-pointer"><X className="w-3.5 h-3.5" /></button>
                </span>
              ))}
            </div>
            <Button onClick={save} className="mt-5" data-testid="save-skills-btn"><Save className="w-4 h-4 mr-1.5" />Save skills</Button>
          </div>
        </TabsContent>

        <TabsContent value="prefs">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
            <div>
              <Label className="mb-2 block font-semibold">Preferred domains</Label>
              <div className="flex flex-wrap gap-2">
                {DOMAINS.map((d) => (
                  <button key={d} onClick={() => toggleArr("preferred_domains", d)} className={`px-3 py-1.5 rounded-full text-sm border font-medium transition-all cursor-pointer ${form.preferred_domains?.includes(d) ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/40"}`}>{d}</button>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-2 block font-semibold">Preferred locations</Label>
              <div className="flex flex-wrap gap-2">
                {LOCATIONS.map((l) => (
                  <button key={l} onClick={() => toggleArr("preferred_locations", l)} className={`px-3 py-1.5 rounded-full text-sm border font-medium transition-all cursor-pointer ${form.preferred_locations?.includes(l) ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/40"}`}>{l}</button>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-2 block font-semibold">Preferred type</Label>
              <div className="flex gap-2">
                {["Remote", "On-site", "Hybrid"].map((t) => (
                  <button key={t} onClick={() => setForm({ ...form, preferred_type: t })} className={`px-4 py-1.5 rounded-full text-sm border font-medium cursor-pointer ${form.preferred_type === t ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}>{t}</button>
                ))}
              </div>
            </div>
            <Button onClick={save} data-testid="save-prefs-btn"><Save className="w-4 h-4 mr-1.5" />Save preferences</Button>
          </div>
        </TabsContent>

        <TabsContent value="alerts">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div><p className="font-semibold">Email notifications</p><p className="text-sm text-muted-foreground">Get new match alerts in your inbox.</p></div>
              <Switch checked={alerts.email} onCheckedChange={(c) => setAlerts({ ...alerts, email: c })} data-testid="alert-email" />
            </div>
            <div className="flex items-center justify-between">
              <div><p className="font-semibold">In-app notifications</p><p className="text-sm text-muted-foreground">Get notified while browsing.</p></div>
              <Switch checked={alerts.in_app} onCheckedChange={(c) => setAlerts({ ...alerts, in_app: c })} data-testid="alert-inapp" />
            </div>
            <Button onClick={() => toast.success("Alert preferences saved!")} data-testid="save-alerts-btn"><Save className="w-4 h-4 mr-1.5" />Save</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}