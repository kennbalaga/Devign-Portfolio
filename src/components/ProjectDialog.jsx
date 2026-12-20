"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { getLenis } from "../hooks/useLenis";
import ProjectVisual from "./ProjectVisual";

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
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project overview"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-zinc-950/60 text-white backdrop-blur-sm transition-colors hover:bg-zinc-950/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--line)]">
          <ProjectVisual project={project} />
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
            {project.frameLabel}
          </p>
          <h2
            id="project-dialog-title"
            className="mt-2 font-display text-3xl uppercase tracking-tight text-[var(--foreground)] sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="mt-2 font-mono text-xs text-[var(--muted)]">
            {project.metadata}
          </p>
          <p className="section-copy mt-5 max-w-xl text-sm">
            {project.description}
          </p>

          <div className="section-rule mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--muted)]">
              Project {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="action-button"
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
