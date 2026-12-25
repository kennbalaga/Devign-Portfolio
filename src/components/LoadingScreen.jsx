import { useEffect, useRef, useState } from "react";
import ColorMark from "./ColorMark";
import "./LoadingScreen.css";

const MIN_VISIBLE_MS = 3000;
const EXIT_MS = 700;

export default function LoadingScreen({ onExitStart, onComplete }) {
  const [exiting, setExiting] = useState(false);
  const sceneRef = useRef(null);

  useEffect(() => {
    document.getElementById("preloader")?.remove();

    let minimumElapsed = false;
    let pageReady = document.readyState === "complete";
    let exitStarted = false;
    let exitTimer;
    let flightFrame;

    const maybeExit = () => {
      if (!minimumElapsed || !pageReady || exitStarted) return;
      exitStarted = true;
      onExitStart();
      setExiting(true);
      exitTimer = window.setTimeout(onComplete, EXIT_MS);
      flightFrame = window.requestAnimationFrame(() => {
        const scene = sceneRef.current;
        const target = document.querySelector("[data-brand-mark-target]");
        if (scene && target) {
          const from = scene.getBoundingClientRect();
          const to = target.getBoundingClientRect();
          scene.style.setProperty("--flight-x", `${to.left + to.width / 2 - (from.left + from.width / 2)}px`);
          scene.style.setProperty("--flight-y", `${to.top + to.height / 2 - (from.top + from.height / 2)}px`);
          scene.style.setProperty("--flight-scale", String(to.width / scene.offsetWidth));
          scene.classList.add("devign-loader__scene--flying");
        }
      });
    };

    const onLoad = () => {
      pageReady = true;
      maybeExit();
    };

    window.addEventListener("load", onLoad, { once: true });
    const minimumTimer = window.setTimeout(() => {
      minimumElapsed = true;
      maybeExit();
    }, MIN_VISIBLE_MS);
    // Keep the animated mark visible while loading, but never trap visitors there.
    const fallbackTimer = window.setTimeout(onLoad, 10000);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(minimumTimer);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(exitTimer);
      window.cancelAnimationFrame(flightFrame);
    };
  }, [onExitStart, onComplete]);

  return (
    <div className={`devign-loader${exiting ? " devign-loader--exiting" : ""}`} role="status" aria-label="Loading portfolio">
      <span className="sr-only">Loading portfolio</span>
      <div className="devign-loader__backdrop" aria-hidden="true" />
      <ColorMark showCursor sceneRef={sceneRef} />
    </div>
  );
}
