"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ onToggle, isDark }) {
  return (
    <button
      onClick={onToggle}
      className="w-10 h-10 rounded-lg border border-zinc-200/90 flex items-center justify-center transition-all duration-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800/50"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
      ) : (
        <Moon className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
      )}
    </button>
  );
}
