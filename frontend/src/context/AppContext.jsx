import React, { createContext, useContext, useEffect, useState, useMemo } from "react";
import { DEFAULT_USER, INTERNSHIPS, matchScore } from "../lib/mockData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("imaai_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [saved, setSaved] = useState(() => {
    const stored = localStorage.getItem("imaai_saved");
    return stored ? JSON.parse(stored) : [];
  });
  const [activity, setActivity] = useState(() => {
    const stored = localStorage.getItem("imaai_activity");
    return stored ? JSON.parse(stored) : [];
  });
  const [roadmaps, setRoadmaps] = useState(() => {
    const stored = localStorage.getItem("imaai_roadmaps");
    return stored ? JSON.parse(stored) : {};
  });
  const [theme, setTheme] = useState(() => localStorage.getItem("imaai_theme") || "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("imaai_theme", theme);
  }, [theme]);

  useEffect(() => { localStorage.setItem("imaai_user", JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem("imaai_saved", JSON.stringify(saved)); }, [saved]);
  useEffect(() => { localStorage.setItem("imaai_activity", JSON.stringify(activity)); }, [activity]);
  useEffect(() => { localStorage.setItem("imaai_roadmaps", JSON.stringify(roadmaps)); }, [roadmaps]);

  const login = (payload) => setUser({ ...DEFAULT_USER, ...payload });
  const logout = () => { setUser(null); };
  const updateUser = (patch) => setUser((u) => ({ ...u, ...patch }));

  const toggleSave = (id) => {
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [id, ...s]));
  };

  const logActivity = (action, internship) => {
    setActivity((a) => [
      { id: Date.now(), action, internship_id: internship.id, title: internship.title, company: internship.company, ts: new Date().toISOString() },
      ...a.slice(0, 19),
    ]);
  };

  const setRoadmap = (id, data) => setRoadmaps((r) => ({ ...r, [id]: data }));
  const updateRoadmapProgress = (id, weekIdx, taskIdx, done) => {
    setRoadmaps((r) => {
      const rm = r[id];
      if (!rm) return r;
      const newWeeks = rm.weeks.map((w, wi) =>
        wi === weekIdx
          ? { ...w, task_progress: { ...(w.task_progress || {}), [taskIdx]: done } }
          : w
      );
      return { ...r, [id]: { ...rm, weeks: newWeeks } };
    });
  };

  const recommendations = useMemo(() => {
    if (!user) return [];
    return [...INTERNSHIPS]
      .map((i) => ({ ...i, score: matchScore(user.skills, i.skills_required) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
  }, [user]);

  const value = {
    user, login, logout, updateUser,
    saved, toggleSave,
    activity, logActivity,
    roadmaps, setRoadmap, updateRoadmapProgress,
    theme, setTheme,
    recommendations,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);