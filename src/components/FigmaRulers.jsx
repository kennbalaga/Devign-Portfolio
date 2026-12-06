"use client";

import { useEffect, useRef } from "react";

/**
 * Figma-style canvas rulers overlay with interactive green cursor-tracking lines.
 *
 * Zero layout impact: rendered inside an `absolute inset-0` container inside the
 * relative page wrapper, never wrapping or pushing page content.
 */
export default function FigmaRulers() {
  const topLineRef = useRef(null);
  const leftLineRef = useRef(null);
  const leftRulerRef = useRef(null);

  const rafRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          // Top ruler: horizontal position only (scrolls with page)
          if (topLineRef.current) {
            topLineRef.current.style.transform = `translateX(${e.clientX}px)`;
          }

          // Left ruler: exact Y-axis positioning via getBoundingClientRect()
          if (leftLineRef.current && leftRulerRef.current) {
            const rect = leftRulerRef.current.getBoundingClientRect();
            const relativeY = e.clientY - rect.top;
            leftLineRef.current.style.transform = `translate3d(0, ${relativeY}px, 0)`;
            leftLineRef.current.style.opacity = relativeY >= 0 && relativeY <= rect.height ? "1" : "0";
          }

          rafRef.current = null;
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const horizontalTicks = [-100, 0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800];
  const verticalTicks = Array.from(
    { length: 60 },
    (_, i) => i * 100
  );

  return (
    <div className="absolute inset-0 pointer-events-none select-none z-30 overflow-hidden" aria-hidden="true">
      {/* Top Horizontal Ruler — scrolls with page, sits below navbar */}
      <div className="absolute top-20 left-0 right-0 h-6 bg-[#efefe9]/85 backdrop-blur-xs border-b border-zinc-300/80 flex items-end overflow-hidden z-0 relative dark:bg-zinc-800/85 dark:border-zinc-700/80">
        {/* Corner Intersection Square */}
        <div className="w-6 h-6 shrink-0 bg-[#efefe9] border-r border-b border-zinc-300/80 dark:bg-zinc-800 dark:border-zinc-700" />

        {/* Tick Marks & Pixel Numbers Track */}
        <div className="relative flex-1 h-full flex items-start pl-1 pt-0.5 border-l border-zinc-400/60">
          {horizontalTicks.map((tick) => (
            <div
              key={tick}
              className="w-[100px] shrink-0 h-full border-l border-zinc-400/60 relative flex items-start pl-1 pt-0.5"
            >
              {/* Pixel number */}
              <span className="font-mono text-[9px] leading-none text-zinc-400/80 whitespace-nowrap dark:text-zinc-500">
                {tick}
              </span>

              {/* Minor ticks every 10px */}
              {[10, 20, 30, 40].map((minor) => (
                <div
                  key={minor}
                  className={`absolute bottom-0 left-[${minor}px] h-1 border-r border-zinc-300/60 dark:border-zinc-700/60`}
                />
              ))}
              {/* Medium tick at 50px */}
              <div className="absolute bottom-0 left-[50px] h-1.5 border-r border-zinc-400/60 dark:border-zinc-600/60" />
            </div>
          ))}

          {/* Green selection range highlight (150px to 1250px => left at 250px, width 950px) */}
          <div
            className="absolute inset-y-0 left-[250px] w-[950px] bg-[#10b981]/20 border-x border-[#10b981]/60"
          />
          {/* Green vertical indicator tick at start of highlight */}
          <div className="absolute bottom-0 left-[250px] h-1.5 border-r border-[#10b981]/80" />

          {/* Top ruler vertical tracking line (green) */}
          <div
            ref={topLineRef}
            className="absolute top-0 bottom-0 left-0 w-[1.5px] bg-[#10b981] pointer-events-none z-50 will-change-transform"
          />
        </div>
      </div>

      {/* Left Vertical Ruler — scrolls with page, spans full document height */}
      <div
        ref={leftRulerRef}
        className="absolute top-[calc(5rem+1.5rem)] left-0 bottom-0 w-6 bg-[#efefe9]/85 border-r border-zinc-300/80 flex flex-col justify-start overflow-hidden z-0 relative dark:bg-zinc-800/85 dark:border-zinc-700/80"
      >
        {/* Left ruler horizontal tracking line (green) */}
        <div
          ref={leftLineRef}
          className="absolute left-0 right-0 top-0 w-full h-[2px] bg-[#10b981] pointer-events-none z-50 will-change-transform"
        />

        {verticalTicks.map((tick) => (
          <div
            key={tick}
            className="h-[100px] w-full shrink-0 border-t border-zinc-400/60 relative"
          >
            {/* Rotated pixel number */}
            <span
              className="-rotate-90 origin-top-left translate-y-3.5 translate-x-0.5 font-mono text-[9px] leading-none text-zinc-400/80 whitespace-nowrap absolute top-1 left-1 dark:text-zinc-500"
            >
              {tick}
            </span>

            {/* Minor horizontal ticks every 10px */}
            {[10, 20, 30, 40].map((minor) => (
              <div
                key={minor}
                className={`absolute top-[${minor}px] right-0 w-1 border-b border-zinc-300/60 dark:border-zinc-700/60`}
              />
            ))}
            {/* Medium tick at 50px */}
            <div className="absolute top-[50px] right-0 w-1.5 border-b border-zinc-400/60 dark:border-zinc-600/60" />
          </div>
        ))}
      </div>
    </div>
  );
}
