import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Sparkles, Mail, Lock, User as UserIcon, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Auth() {
  const { login } = useApp();
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const [mode, setMode] = useState(sp.get("mode") === "register" ? "register" : "login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }
    login({ email: form.email, name: form.name || form.email.split("@")[0] });
    toast.success(mode === "register" ? "Account created!" : "Welcome back!");
    if (mode === "register") nav("/onboarding");
    else nav("/dashboard");
  };

  const googleSignIn = () => {
    login({ email: "demo@internshipmatch.ai", name: "Demo Student" });
    toast.success("Signed in with Google");
    nav("/dashboard");
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="blob bg-indigo-400 w-[400px] h-[400px] -top-32 -right-32" />
      <div className="blob bg-violet-400 w-[300px] h-[300px] -bottom-32 -left-32" />

      <div className="relative w-full max-w-md" data-testid="auth-card">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-[Outfit] font-bold text-lg">Internship Match</span>
          </div>

          <h1 className="font-[Outfit] text-3xl font-bold mb-2">
            {mode === "register" ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-sm text-muted-foreground mb-7">
            {mode === "register" ? "Start getting AI-matched internships in seconds." : "Sign in to continue to your dashboard."}
          </p>

          <Button variant="outline" type="button" onClick={googleSignIn} data-testid="google-signin-btn" className="w-full mb-4 h-11">
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
            Continue with Google
          </Button>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground font-medium">OR</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "register" && (
              <div>
                <Label htmlFor="name" className="text-sm font-medium mb-1.5 block">Full name</Label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input id="name" data-testid="auth-name-input" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="pl-9 h-11" placeholder="Jane Doe" />
                </div>
              </div>
            )}
            <div>
              <Label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email</Label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" data-testid="auth-email-input" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="pl-9 h-11" placeholder="jane@college.edu" />
              </div>
            </div>
            <div>
              <Label htmlFor="password" className="text-sm font-medium mb-1.5 block">Password</Label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" data-testid="auth-password-input" type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className="pl-9 h-11" placeholder="••••••••" />
              </div>
            </div>
            <Button type="submit" data-testid="auth-submit-btn" className="w-full h-11 bg-primary hover:bg-primary/90">
              {mode === "register" ? "Create account" : "Sign in"} <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </form>

          <p className="text-sm text-center text-muted-foreground mt-6">
            {mode === "register" ? "Already have an account?" : "New here?"}{" "}
            <button onClick={() => setMode(mode === "register" ? "login" : "register")} data-testid="auth-toggle-btn" className="text-primary font-semibold hover:underline cursor-pointer">
              {mode === "register" ? "Sign in" : "Create one"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}