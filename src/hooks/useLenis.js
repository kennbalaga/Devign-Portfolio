"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

// Shared instance so overlays (e.g. the project dialog) can pause scrolling.
let lenisInstance = null;

export function getLenis() {
  return lenisInstance;
}

/**
 * Initializes Lenis smooth scroll on the window.
 *
 * Runs a requestAnimationFrame loop that drives Lenis each frame and cleans
 * itself up on unmount (also handles React StrictMode double-mounting).
 */
export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      touchMultiplier: 2,
    });

    lenisInstance = lenis;

    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);
}
