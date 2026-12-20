"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Modernized loading screen that matches the DEVIGN portfolio theme.
 *
 * - Uses the active page theme
 * - "PREPARING PORTFOLIO" label at top-center (where the wordmark was)
 * - Blue horizontal progress line with the percent indicator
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
      className={`fixed inset-0 z-[60] overflow-hidden flex items-center justify-center bg-[var(--page)] text-center text-[var(--foreground)] ${
        exiting
          ? "animate-loading-fade-out pointer-events-none"
          : "animate-loading-fade-in"
      }`}
      aria-label="Loading portfolio"
    >


      {/* Label at top-center, just above the progress bar */}
      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <span className="font-body text-[11px] font-medium tracking-widest uppercase text-[var(--muted)]">
          PREPARING PORTFOLIO
        </span>
      </div>

      {/* Progress line + percent dead-center */}
      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 w-full max-w-[280px]">
        <div className="w-full h-[3px] overflow-hidden rounded-full bg-[var(--line)]">
          <div
            className="h-full rounded-full bg-[var(--accent)]"
            style={{
              width: `${progress}%`,
              transition: "width 0.2s ease-out",
            }}
          />
        </div>
        <span className="font-body text-[13px] font-semibold text-[var(--foreground)]">
          {progress}%
        </span>
      </div>
    </div>
  );
}


