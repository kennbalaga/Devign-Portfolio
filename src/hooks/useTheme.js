"use client";

import { useEffect, useState } from "react";

/**
 * Manages dark mode state.
 *
 * - Reads saved preference from localStorage on mount
 * - Toggles `.dark` class on <html> element
 * - Falls back to system preference if no saved value
 * - Persists choice to localStorage on change
 *
 * Returns [isDark, toggleTheme]
 */
export default function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("devign-theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("devign-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("devign-theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return [isDark, toggleTheme];
}
