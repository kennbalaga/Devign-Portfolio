"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ onToggle, isDark }) {
  return (
    <button
      onClick={onToggle}
      type="button"
      className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--foreground)] transition-opacity hover:opacity-70"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <Sun aria-hidden="true" className={`absolute h-5 w-5 transition-[opacity,transform] duration-500 ${isDark ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-90 opacity-0"}`} />
      <Moon aria-hidden="true" className={`absolute h-5 w-5 transition-[opacity,transform] duration-500 ${isDark ? "scale-75 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"}`} />
    </button>
  );
}
