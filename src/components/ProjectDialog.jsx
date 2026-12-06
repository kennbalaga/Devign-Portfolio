"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { getLenis } from "../hooks/useLenis";

/**
 * Accessible project overview dialog.
 *
 * Closes on Escape or a backdrop click, locks body scroll while open, and
 * restores focus to the card that opened it.
 */
export default function ProjectDialog({
  project,
  index = 0,
  total = 1,
  onClose,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    const lenis = getLenis();
    lenis?.stop();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-zinc-950/60 p-4 backdrop-blur-sm sm:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#f4f4f1] shadow-2xl dark:border-zinc-700 dark:bg-zinc-900"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project overview"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-zinc-950/60 text-white backdrop-blur-sm transition-colors hover:bg-zinc-950/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden border-b border-zinc-200/80 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
            onError={(event) => {
              event.target.src = `https://picsum.photos/800/500.jpg?blur=2&seed=${project.id}`;
            }}
          />
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
            {project.frameLabel}
          </p>
          <h2
            id="project-dialog-title"
            className="mt-2 font-display text-3xl uppercase tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {project.metadata}
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-4 dark:border-zinc-700">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
              Project {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              Back to work
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
