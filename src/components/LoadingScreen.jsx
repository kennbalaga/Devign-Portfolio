"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Modernized loading screen that matches the DEVIGN portfolio theme.
 *
 * - Same `#f4f4f1` canvas background + subtle pixel grid as the site
 * - "PREPARING PORTFOLIO" label at top-center (where the wordmark was)
 * - Emerald horizontal progress line dead-center with the percent indicator
 * - Smooth fade-in / fade-out using the theme's cubic-bezier easing
 *
 * @param {Function} onComplete Called once the exit animation finishes.
 */
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finish = useCallback(() => {
    setExiting(true);
    const timer = setTimeout(() => {
      onComplete?.();
    }, 600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  useEffect(() => {
    // Hand over from the HTML preloader (index.html) as soon as React paints
    const preloader = document.getElementById("preloader");
    if (preloader) preloader.remove();

    let start = performance.now();
    const duration = 1400;
    let rafId;

    function tick(now) {
      const elapsed = now - start;
      const p = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(p);

      if (elapsed >= duration) {
        cancelAnimationFrame(rafId);
        setTimeout(finish, 300); // hold at 100% briefly, then exit
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finish]);

  return (
    <div
      className={`fixed inset-0 z-[60] bg-[#f4f4f1] overflow-hidden flex items-center justify-center text-center dark:bg-zinc-900 ${
        exiting
          ? "animate-loading-fade-out pointer-events-none"
          : "animate-loading-fade-in"
      }`}
      aria-label="Loading portfolio"
    >
      {/* Subtle pixel grid matching the site canvas background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(#d4d4d0 1px, transparent 1px)',
          backgroundSize: "16px 16px",
          opacity: exiting ? 0 : 1,
          transition: "opacity 0.6s ease",
        }}
      />

      {/* Label at top-center, just above the progress bar */}
      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <span className="font-body text-[11px] font-medium tracking-widest uppercase text-zinc-400 dark:text-zinc-300">
          PREPARING PORTFOLIO
        </span>
      </div>

      {/* Progress line + percent dead-center */}
      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 w-full max-w-[280px]">
        <div className="w-full h-[3px] bg-zinc-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            style={{
              width: `${progress}%`,
              transition: "width 0.2s ease-out",
            }}
          />
        </div>
        <span className="font-body text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
          {progress}%
        </span>
      </div>
    </div>
  );
}
