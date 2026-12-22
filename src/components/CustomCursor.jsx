import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./CustomCursor.css";

const textFieldSelector = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]';
const interactiveSelector = 'a[href], button:not(:disabled), summary, [role="button"], [data-cursor-interactive]';

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const root = document.documentElement;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const forcedColors = window.matchMedia("(forced-colors: active)");
    if (!cursor) return undefined;

    const hide = () => {
      cursor.dataset.visible = "false";
      cursor.dataset.pressed = "false";
      root.classList.remove("custom-cursor-enabled");
    };

    const move = (event) => {
      if (!finePointer.matches || forcedColors.matches || event.pointerType !== "mouse") {
        hide();
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(textFieldSelector)) {
        hide();
        return;
      }

      cursor.style.transform = `translate3d(${event.clientX - 2}px, ${event.clientY - 2}px, 0)`;
      cursor.dataset.interactive = String(Boolean(target?.closest(interactiveSelector)));
      cursor.dataset.flipX = String(event.clientX > window.innerWidth - 110);
      cursor.dataset.flipY = String(event.clientY > window.innerHeight - 65);
      cursor.dataset.visible = "true";
      root.classList.add("custom-cursor-enabled");
    };

    const press = (event) => {
      if (event.pointerType === "mouse" && cursor.dataset.visible === "true") {
        cursor.dataset.pressed = "true";
      }
    };
    const release = () => { cursor.dataset.pressed = "false"; };
    const onVisibilityChange = () => { if (document.hidden) hide(); };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointercancel", hide, { passive: true });
    window.addEventListener("blur", hide);
    document.addEventListener("pointerleave", hide);
    document.addEventListener("visibilitychange", onVisibilityChange);
    finePointer.addEventListener("change", hide);
    forcedColors.addEventListener("change", hide);

    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      finePointer.removeEventListener("change", hide);
      forcedColors.removeEventListener("change", hide);
    };
  }, []);

  return createPortal(
    <div ref={cursorRef} className="custom-cursor" data-visible="false" data-interactive="false" data-pressed="false" aria-hidden="true">
      <svg className="custom-cursor-pointer" viewBox="0 0 28 32" fill="none">
        <path d="M2 2 23 14l-9 2-4 11L2 2Z" fill="currentColor" stroke="var(--page)" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <span className="custom-cursor-tag">YOU</span>
    </div>,
    document.body
  );
}
