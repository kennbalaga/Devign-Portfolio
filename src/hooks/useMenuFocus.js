import { useEffect, useRef } from "react";
import { getLenis } from "./useLenis";

export default function useMenuFocus(isOpen, setIsOpen, triggerRef) {
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => triggerRef.current?.focus());

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [
        triggerRef.current,
        ...(menuRef.current?.querySelectorAll('a[href]:not([tabindex="-1"]), button:not([tabindex="-1"])') ?? []),
      ].filter(Boolean);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focusIsInside = document.activeElement === triggerRef.current || menuRef.current?.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !focusIsInside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !focusIsInside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen, setIsOpen, triggerRef]);

  return menuRef;
}
