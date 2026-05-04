import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import { Toaster } from "./components/ui/sonner";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import InternshipDetail from "./pages/InternshipDetail";
import Roadmap from "./pages/Roadmap";
import Saved from "./pages/Saved";
import Settings from "./pages/Settings";
import Resume from "./pages/Resume";

function Protected({ children }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}

function Shell() {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-4rem)]">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<Protected><Onboarding /></Protected>} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/search" element={<Protected><Search /></Protected>} />
          <Route path="/internship/:id" element={<Protected><InternshipDetail /></Protected>} />
          <Route path="/roadmap/:id" element={<Protected><Roadmap /></Protected>} />
          <Route path="/saved" element={<Protected><Saved /></Protected>} />
          <Route path="/resume" element={<Protected><Resume /></Protected>} />
          <Route path="/settings" element={<Protected><Settings /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AppProvider>
          <Shell />
          <Toaster position="top-right" richColors />
        </AppProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;