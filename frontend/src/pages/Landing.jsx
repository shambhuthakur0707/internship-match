import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { motion } from "framer-motion";
import { Sparkles, Zap, Target, Map, ArrowRight, CheckCircle2, Search, Rocket } from "lucide-react";

const features = [
  { icon: Search, title: "Real-time Scraping", desc: "Live internships from LinkedIn, Internshala, Naukri, Unstop & more — updated continuously." },
  { icon: Target, title: "AI Match Score", desc: "Get a personalized % match for every internship based on your skills, domain and preferences." },
  { icon: Map, title: "4-Week Roadmap", desc: "Missing a skill? Agentic AI generates a week-by-week learning plan with curated resources." },
  { icon: Zap, title: "Smart Filters", desc: "Filter by location, stipend, duration, platform & type — find your fit in seconds." },
];

const steps = [
  { n: "01", title: "Build your profile", desc: "Upload your resume, add skills, tell us what you want." },
  { n: "02", title: "Discover matches", desc: "Our agentic AI ranks live internships by how well they fit you." },
  { n: "03", title: "Bridge the gap", desc: "Follow a 4-week roadmap to master missing skills before applying." },
];

const stats = [
  { label: "Live Internships", value: "12K+" },
  { label: "Student Success", value: "94%" },
  { label: "Partner Platforms", value: "5+" },
  { label: "AI Matches / Day", value: "50K" },
];

export default function Landing() {
  const nav = useNavigate();
  return (
    <div className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative" data-testid="landing-hero">
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="blob bg-indigo-400 w-[500px] h-[500px] -top-32 -right-32" />
        <div className="blob bg-violet-400 w-[400px] h-[400px] top-40 -left-32" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Powered by Agentic AI
            </div>
            <h1 className="font-[Outfit] text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6">
              Stop applying.<br />Start <span className="gradient-text">matching.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
              An AI-powered internship recommender that scrapes real-time postings from LinkedIn, Internshala, Naukri & more — matches them to your skills, and builds you a custom roadmap for anything you're missing.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => nav("/auth?mode=register")} data-testid="hero-cta-primary" className="bg-primary hover:bg-primary/90 text-base h-12 px-7">
                Find my internship <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => nav("/auth")} data-testid="hero-cta-secondary" className="text-base h-12 px-7">
                Sign in
              </Button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-[Outfit] text-3xl md:text-4xl font-black text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative py-20 md:py-28 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">Features</div>
            <h2 className="font-[Outfit] text-3xl md:text-5xl font-bold tracking-tight mb-4">Everything you need to land the right role.</h2>
            <p className="text-lg text-muted-foreground">Built for students who want more than generic job boards.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="bg-card border border-border rounded-2xl p-6 card-hover">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" strokeWidth={2} />
                </div>
                <h3 className="font-[Outfit] text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-20 md:py-28 bg-secondary/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">How it works</div>
              <h2 className="font-[Outfit] text-3xl md:text-5xl font-bold tracking-tight mb-4">From skills to offer in 3 steps.</h2>
              <p className="text-lg text-muted-foreground">Our agentic AI doesn't just search — it strategizes. It closes your skill gaps before you apply.</p>
              <Button size="lg" className="mt-8" onClick={() => nav("/auth?mode=register")} data-testid="how-it-works-cta">
                Try it free <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="lg:col-span-7 space-y-4">
              {steps.map((s, i) => (
                <motion.div key={s.n} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex gap-6 p-6 rounded-2xl bg-card border border-border">
                  <div className="font-[Outfit] text-5xl font-black text-primary/20 shrink-0">{s.n}</div>
                  <div>
                    <h3 className="font-[Outfit] text-xl font-bold mb-1">{s.title}</h3>
                    <p className="text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6">Sourced from top platforms</p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 font-[Outfit] text-lg md:text-xl font-bold text-muted-foreground/60">
            {["LinkedIn", "Internshala", "Naukri", "Unstop", "AngelList"].map((p) => (
              <span key={p} className="hover:text-foreground transition-colors">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="blob bg-indigo-500 w-[400px] h-[400px] top-0 right-0" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[Outfit] text-4xl md:text-6xl font-black tracking-tight mb-6">
            Your dream internship is <span className="gradient-text">waiting.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students using agentic AI to find, match, and prepare — all in one place.
          </p>
          <Button size="lg" onClick={() => nav("/auth?mode=register")} data-testid="footer-cta" className="h-12 px-8 text-base bg-primary hover:bg-primary/90">
            <Rocket className="w-4 h-4 mr-2" /> Start matching for free
          </Button>
          <div className="flex items-center justify-center gap-5 mt-8 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Free forever</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 2-min setup</span>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold">Internship Match Using Agentic AI</span>
          </div>
          <div>© 2026 Internship Match. Built for students.</div>
        </div>
      </footer>
    </div>
  );
}