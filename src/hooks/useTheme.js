"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const storageKey = "devign-theme-v2";

/**
 * Manages dark mode state.
 *
 * - Reads saved preference from localStorage on mount
 * - Starts in light mode when no preference has been saved
 * - Toggles `.dark` class on <html> element
 * - Persists choice to localStorage on change
 *
 * Returns [isDark, toggleTheme]
 */
export default function useTheme() {
  const transitionRef = useRef(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;

    const saved = localStorage.getItem(storageKey);
    if (saved !== null) {
      return saved === "dark";
    }

    return false;
  });

  useEffect(() => {
    const root = document.documentElement;

    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem(storageKey, "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem(storageKey, "light");
    }
  }, [isDark]);

  const toggleTheme = () => {
    if (transitionRef.current) return;

    const nextIsDark = !isDark;
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const applyTheme = () => {
      root.classList.toggle("dark", nextIsDark);
      localStorage.setItem(storageKey, nextIsDark ? "dark" : "light");
      flushSync(() => setIsDark(nextIsDark));
    };

    transitionRef.current = true;
    if (!reduceMotion && document.startViewTransition) {
      const transition = document.startViewTransition(applyTheme);
      transition.finished.then(
        () => { transitionRef.current = false; },
        () => { transitionRef.current = false; }
      );
      return;
    }

    if (!reduceMotion) {
      root.classList.add("theme-transitioning");
      // Allow the browser to establish the starting colors before they change.
      void root.offsetWidth;
    }
    applyTheme();
    window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
      transitionRef.current = false;
    }, reduceMotion ? 0 : 500);
  };

  return [isDark, toggleTheme];
}
