"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Figma-style interactive selection bounding box.
 *
 * Wraps any element and, on hover, reveals a selection frame with 8 resize
 * handles and a bottom dimension pill. The overlay is pointer-events-none so
 * it never blocks interaction with the wrapped content.
 *
 * @param {React.ReactNode} children        Content to wrap
 * @param {string}          className       Extra Tailwind classes for wrapper
 * @param {string}          dimensions      Static pill label; when omitted the
 *                                          real pixel size is measured via
 *                                          ResizeObserver
 * @param {boolean}         showHandles     Toggle the 8 corner/edge handles
 * @param {"green" | "blue"} color          Frame color theme
 * @param {boolean}         showCollaborator Show orange multiplayer cursor +
 *                                          badge at top-right corner
 */
export default function FigmaBoundingBox({
  children,
  className = "",
  dimensions,
  showHandles = true,
  color = "green",
  showCollaborator = false,
}) {
  const ref = useRef(null);
  const [dims, setDims] = useState(null);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setDims({ w: Math.round(rect.width), h: Math.round(rect.height) });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width, height } = entry.contentRect;
          setDims({ w: Math.round(width), h: Math.round(height) });
        }
      });
      ro.observe(el);
    } else {
      measure();
      window.addEventListener("resize", measure);
    }

    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const borderColor = color === "blue" ? "border-[#4f46e5]" : "border-[#10b981]";
  const pillBg = color === "blue" ? "bg-[#4f46e5]" : "bg-[#10b981]";
  const label = dimensions ?? (dims ? `${dims.w} × ${dims.h}` : null);

  return (
    <div
      ref={ref}
      className={`relative group inline-block overflow-visible select-none ${className}`}
    >
      {children}

      {/* Selection overlay: hidden by default, scales/fades in on group-hover */}
      <div
        className="pointer-events-none absolute -inset-1.5 z-20 opacity-0 scale-[0.98] group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-out select-none"
      >
        {/* 1.5px selection outline */}
        <div className={`absolute inset-0 border-[1.5px] ${borderColor} rounded-sm`} />

        {showHandles && (
          <>
            {/* 4 corner handles */}
            <div className={`w-2.5 h-2.5 bg-white border-[1.5px] ${borderColor} absolute -top-[5px] -left-[5px] scale-50 group-hover:scale-100 transition-transform duration-200 delay-75`} />
            <div className={`w-2.5 h-2.5 bg-white border-[1.5px] ${borderColor} absolute -top-[5px] -right-[5px] scale-50 group-hover:scale-100 transition-transform duration-200 delay-75`} />
            <div className={`w-2.5 h-2.5 bg-white border-[1.5px] ${borderColor} absolute -bottom-[5px] -left-[5px] scale-50 group-hover:scale-100 transition-transform duration-200 delay-75`} />
            <div className={`w-2.5 h-2.5 bg-white border-[1.5px] ${borderColor} absolute -bottom-[5px] -right-[5px] scale-50 group-hover:scale-100 transition-transform duration-200 delay-75`} />
            {/* 4 edge-midpoint handles */}
            <div className={`w-2.5 h-2.5 bg-white border-[1.5px] ${borderColor} absolute -top-[5px] left-1/2 -translate-x-1/2 scale-50 group-hover:scale-100 transition-transform duration-200 delay-75`} />
            <div className={`w-2.5 h-2.5 bg-white border-[1.5px] ${borderColor} absolute -bottom-[5px] left-1/2 -translate-x-1/2 scale-50 group-hover:scale-100 transition-transform duration-200 delay-75`} />
            <div className={`w-2.5 h-2.5 bg-white border-[1.5px] ${borderColor} absolute top-1/2 -translate-y-1/2 -left-[5px] scale-50 group-hover:scale-100 transition-transform duration-200 delay-75`} />
            <div className={`w-2.5 h-2.5 bg-white border-[1.5px] ${borderColor} absolute top-1/2 -translate-y-1/2 -right-[5px] scale-50 group-hover:scale-100 transition-transform duration-200 delay-75`} />
          </>
        )}

        {/* Top-right collaborator cursor + badge */}
        {showCollaborator && (
          <div className="absolute top-[-10px] right-[-10px] flex items-center gap-1">
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-[#f97316] border border-white shadow-sm ring-2 ring-offset-2 ring-[#f97316]/20" />
              <span className="absolute -top-1 right-[26px] z-10 bg-[#f97316] text-white text-[10px] font-mono px-1.5 py-0.5 rounded ml-1 whitespace-nowrap shadow-xs">
                You
              </span>
            </div>
          </div>
        )}

        {/* Bottom-center dimension / label pill */}
        {label && (
          <div className="-bottom-6 left-1/2 -translate-x-1/2 absolute translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 delay-75">
            <span className={`${pillBg} text-white text-[11px] font-mono leading-none px-2.5 py-1 rounded-[4px] whitespace-nowrap shadow-xs`}>
              {label}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
