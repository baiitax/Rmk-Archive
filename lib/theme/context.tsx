"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ArchiveTheme = "light" | "dark";

interface ThemeContextValue {
  theme: ArchiveTheme;
  setTheme: (next: ArchiveTheme) => void;
  toggleTheme: () => void;
  mounted: boolean;
}

const STORAGE_KEY = "kwankwaso-archive-theme";

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
  mounted: false,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ArchiveTheme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as ArchiveTheme | null;
      if (stored === "dark" || stored === "light") {
        setThemeState(stored);
        document.documentElement.setAttribute("data-theme", stored);
      } else {
        const attr = document.documentElement.getAttribute("data-theme");
        if (attr === "dark" || attr === "light") {
          setThemeState(attr);
        } else {
          document.documentElement.setAttribute("data-theme", "light");
        }
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "light");
    }
    setMounted(true);
  }, []);

  const setTheme = (next: ArchiveTheme) => {
    setThemeState(next);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", next);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors in restricted environments
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useArchiveTheme() {
  return useContext(ThemeContext);
}
