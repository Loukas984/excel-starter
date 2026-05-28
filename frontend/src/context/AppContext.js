import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AppContext = createContext(null);

const STORAGE_KEY = "tableo_state_v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // ignore
  }
}

export function AppProvider({ children }) {
  const initial = loadState();
  const [lang, setLang] = useState(initial?.lang || "fr");
  // completedLessons: { "1-1": true, "1-2": true, ... }
  const [completed, setCompleted] = useState(initial?.completed || {});
  const [tourSeen, setTourSeen] = useState(initial?.tourSeen || false);

  useEffect(() => {
    saveState({ lang, completed, tourSeen });
  }, [lang, completed, tourSeen]);

  const markCompleted = (lessonId) => {
    setCompleted((prev) => ({ ...prev, [lessonId]: true }));
  };

  const resetProgress = () => {
    setCompleted({});
    setTourSeen(false);
  };

  const value = useMemo(
    () => ({
      lang,
      setLang,
      completed,
      markCompleted,
      tourSeen,
      setTourSeen,
      resetProgress,
    }),
    [lang, completed, tourSeen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
