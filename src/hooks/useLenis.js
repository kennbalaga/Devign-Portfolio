"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

/**
 * Initializes Lenis smooth scroll on the window.
 *
 * Runs a requestAnimationFrame loop that drives Lenis each frame and cleans
 * itself up on unmount (also handles React StrictMode double-mounting).
 */
export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
