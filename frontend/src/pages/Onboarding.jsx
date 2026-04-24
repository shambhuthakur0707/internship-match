import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Progress } from "../components/ui/progress";
import { ALL_SKILLS, LOCATIONS } from "../lib/mockData";
import { Upload, X, Check, ArrowRight, ArrowLeft, Sparkles, FileText } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function Onboarding() {
  const { user, updateUser } = useApp();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(user?.name || "");
  const [college, setCollege] = useState("");
  const [year, setYear] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [resume, setResume] = useState(null);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const totalSteps = 4;
  const progress = ((step + 1) / totalSteps) * 100;

  const parseResume = (file) => {
    setResume(file);
    setTimeout(() => {
      const suggested = ["React", "JavaScript", "Python", "HTML", "CSS", "Git"];
      setSkills(suggested);
      toast.success(`Resume parsed! Found ${suggested.length} skills`);
    }, 700);
  };

  const addSkill = (s) => {
    const v = s.trim();
    if (!v || skills.includes(v)) return;
    setSkills([...skills, v]);
    setSkillInput("");
  };

  const removeSkill = (s) => setSkills(skills.filter((x) => x !== s));

  const finish = () => {
    updateUser({ name, college, year, location, bio, skills });
    toast.success("Profile ready! Let's find your match.");
    nav("/dashboard");
  };

  if (!user) { nav("/auth"); return null; }

  return (
    <div className="min-h-[calc(100vh-4rem)] py-10 px-4 max-w-2xl mx-auto" data-testid="onboarding-page">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Step {step + 1} of {totalSteps}</span>
          <span className="text-xs text-muted-foreground">{Math.round(progress)}% complete</span>
        </div>
        <Progress value={progress} className="h-2" data-testid="onboarding-progress" />
      </div>

      <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {step === 0 && (
          <div>
            <h1 className="font-[Outfit] text-3xl font-bold mb-2">Welcome! Tell us about yourself.</h1>
            <p className="text-muted-foreground mb-6">We'll use this to personalize your matches.</p>
            <div className="space-y-4">
              <div><Label className="mb-1.5 block">Full name</Label><Input value={name} onChange={(e) => setName(e.target.value)} data-testid="onb-name" /></div>
              <div><Label className="mb-1.5 block">College / University</Label><Input value={college} onChange={(e) => setCollege(e.target.value)} data-testid="onb-college" placeholder="IIT Delhi" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label className="mb-1.5 block">Year</Label><Input value={year} onChange={(e) => setYear(e.target.value)} data-testid="onb-year" placeholder="3rd Year" /></div>
                <div><Label className="mb-1.5 block">Location</Label>
                  <Input list="loc-list" value={location} onChange={(e) => setLocation(e.target.value)} data-testid="onb-location" placeholder="City" />
                  <datalist id="loc-list">{LOCATIONS.map((l) => <option key={l} value={l} />)}</datalist>
                </div>
              </div>
              <div><Label className="mb-1.5 block">Short bio</Label><Textarea value={bio} onChange={(e) => setBio(e.target.value)} data-testid="onb-bio" placeholder="CS student passionate about..." /></div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h1 className="font-[Outfit] text-3xl font-bold mb-2">Upload your resume.</h1>
            <p className="text-muted-foreground mb-6">We'll auto-extract your skills. You can edit them in the next step.</p>
            <label htmlFor="resume-upload" className="block border-2 border-dashed border-border rounded-xl p-10 text-center cursor-pointer hover:border-primary/50 hover:bg-secondary/40 transition-colors" data-testid="resume-drop">
              {resume ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center"><FileText className="w-6 h-6 text-emerald-600" /></div>
                  <p className="font-semibold">{resume.name}</p>
                  <p className="text-xs text-muted-foreground">{(resume.size / 1024).toFixed(1)} KB • Parsed ✓</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center"><Upload className="w-6 h-6 text-muted-foreground" /></div>
                  <p className="font-semibold">Click to upload or drag & drop</p>
                  <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (max 5MB)</p>
                </div>
              )}
              <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => e.target.files[0] && parseResume(e.target.files[0])} />
            </label>
            <p className="text-xs text-center text-muted-foreground mt-4">You can skip and add skills manually in the next step.</p>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="font-[Outfit] text-3xl font-bold mb-2">Confirm your skills.</h1>
            <p className="text-muted-foreground mb-6">Add, remove, or edit. These drive your match score.</p>
            <div className="mb-4 flex gap-2">
              <Input list="skills-list" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(skillInput); } }} placeholder="Type a skill and press Enter" data-testid="skill-input" />
              <datalist id="skills-list">{ALL_SKILLS.map((s) => <option key={s} value={s} />)}</datalist>
              <Button type="button" onClick={() => addSkill(skillInput)} data-testid="add-skill-btn">Add</Button>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[100px] p-4 rounded-xl bg-secondary/40 border border-border" data-testid="skills-list">
              {skills.length === 0 && <p className="text-sm text-muted-foreground">No skills yet. Add some above, or upload a resume.</p>}
              {skills.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20">
                  {s}
                  <button onClick={() => removeSkill(s)} className="hover:text-destructive cursor-pointer" data-testid={`remove-skill-${s}`}><X className="w-3.5 h-3.5" /></button>
                </span>
              ))}
            </div>
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Suggestions</p>
              <div className="flex flex-wrap gap-2">
                {ALL_SKILLS.filter((s) => !skills.includes(s)).slice(0, 10).map((s) => (
                  <button key={s} onClick={() => addSkill(s)} className="text-xs px-2.5 py-1 rounded-full border border-border hover:border-primary hover:text-primary transition-colors cursor-pointer">
                    + {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-10">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-400 mx-auto flex items-center justify-center mb-6">
              <Check className="w-10 h-10 text-white" strokeWidth={3} />
            </div>
            <h1 className="font-[Outfit] text-3xl font-bold mb-3">You're all set, {name.split(" ")[0]}!</h1>
            <p className="text-muted-foreground max-w-md mx-auto mb-2">Our agentic AI is analyzing thousands of live internships to find your top matches.</p>
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> {skills.length} skills • {college || "your college"}
            </p>
          </div>
        )}
      </motion.div>

      <div className="flex items-center justify-between mt-8">
        <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} data-testid="onb-back">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        {step < totalSteps - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)} data-testid="onb-next">
            Continue <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        ) : (
          <Button onClick={finish} data-testid="onb-finish" className="bg-primary hover:bg-primary/90">
            Go to dashboard <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        )}
      </div>
    </div>
  );
}