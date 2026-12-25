import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import useMenuFocus from "../hooks/useMenuFocus";
import { contactEmail, siteName } from "../config";
import ColorMark from "./ColorMark";
import ThemeToggle from "./ThemeToggle";
import "./SiteNavigation.css";

function MenuGlyph() {
  return <span className="site-menu-glyph" aria-hidden="true"><span /><span /><span /></span>;
}

export default function SiteNavigation({ items, currentPage, onBrandClick, isDark, onToggleTheme, brandHidden = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const menuRef = useMenuFocus(isOpen, setIsOpen, triggerRef);
  const menuContentRef = useRef(null);
  const overlayRef = useRef(null);
  const selectionRef = useRef(null);
  const cursorRef = useRef(null);
  const pendingActionRef = useRef(null);
  const actionTimeoutRef = useRef(null);

  useEffect(() => () => window.clearTimeout(actionTimeoutRef.current), []);

  useLayoutEffect(() => {
    const panel = menuRef.current;
    const content = menuContentRef.current;
    if (!panel || !content) return undefined;

    let active = true;
    const measure = () => {
      if (!active) return;
      const triggerSize = triggerRef.current?.offsetHeight ?? 56;
      const availableHeight = Math.max(triggerSize, window.innerHeight - 32);
      const innerHeight = content.querySelector(".site-menu-inner")?.scrollHeight ?? 0;
      const fullHeight = Math.max(content.scrollHeight, innerHeight + triggerSize, 600);
      panel.style.setProperty("--menu-open-height", `${Math.min(fullHeight, availableHeight)}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);

    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [menuRef]);

  useEffect(() => {
    document.documentElement.classList.toggle("site-menu-open", isOpen);
    return () => document.documentElement.classList.remove("site-menu-open");
  }, [isOpen]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const panel = menuRef.current;
    const selection = selectionRef.current;
    const cursor = cursorRef.current;
    if (!overlay || !panel || !selection || !cursor) return undefined;

    let frame;
    let observer;
    const syncSelection = () => {
      const rect = panel.getBoundingClientRect();
      selection.style.left = `${rect.left}px`;
      selection.style.top = `${rect.top}px`;
      selection.style.width = `${rect.width}px`;
      selection.style.height = `${rect.height}px`;
      return rect;
    };

    if (!isOpen) {
      if (!overlay.dataset.drawing && !overlay.dataset.drawn) return undefined;
      overlay.dataset.closing = "true";
      delete overlay.dataset.drawing;
      delete overlay.dataset.drawn;
      const started = performance.now();
      const followClose = (now) => {
        syncSelection();
        if (now - started < 550) frame = requestAnimationFrame(followClose);
        else delete overlay.dataset.closing;
      };
      frame = requestAnimationFrame(followClose);
      return () => cancelAnimationFrame(frame);
    }

    delete overlay.dataset.closing;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => {
        syncSelection();
        overlay.dataset.drawn = "true";
      });
      return () => cancelAnimationFrame(frame);
    }

    const started = performance.now();
    const draw = (now) => {
      const rect = syncSelection();
      const approach = Math.min(1, (now - started) / 550);
      const eased = approach * approach * (3 - 2 * approach);
      const startX = rect.right + 12;
      const startY = rect.top - 18;
      const endX = rect.left - 2;
      const endY = rect.bottom - 2;
      cursor.style.left = `${startX + (endX - startX) * eased}px`;
      cursor.style.top = `${startY + (endY - startY) * eased - Math.sin(Math.PI * eased) * 10}px`;
      overlay.dataset.drawing = "true";
      if (now - started < 550) {
        frame = requestAnimationFrame(draw);
      } else {
        overlay.dataset.drawn = "true";
        delete overlay.dataset.drawing;
        observer = new ResizeObserver(syncSelection);
        observer.observe(panel);
        window.addEventListener("resize", syncSelection);
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", syncSelection);
    };
  }, [isOpen, menuRef]);

  const finishSelection = () => {
    window.clearTimeout(actionTimeoutRef.current);
    actionTimeoutRef.current = null;
    const action = pendingActionRef.current;
    pendingActionRef.current = null;
    action?.();
  };

  const selectItem = (action) => {
    pendingActionRef.current = action;
    setIsOpen(false);
    actionTimeoutRef.current = window.setTimeout(
      finishSelection,
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 650
    );
  };

  const openMenu = () => {
    window.clearTimeout(actionTimeoutRef.current);
    pendingActionRef.current = null;
    setIsOpen(true);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-[var(--page-gutter)]">
        <div className="mx-auto flex h-24 w-full max-w-[1280px] items-center justify-between">
          <button type="button" onClick={onBrandClick} className={`site-brand pointer-events-auto${brandHidden ? " site-brand--awaiting" : ""}`} aria-label={`${siteName} home`}>
            <span className="site-brand__slot" data-brand-mark-target>
              <ColorMark className="site-brand__mark" />
            </span>
          </button>
        </div>
      </header>

      <button
        ref={triggerRef}
        type="button"
        onClick={isOpen ? () => setIsOpen(false) : openMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="site-menu"
        className="site-menu-trigger"
      >
        <MenuGlyph />
      </button>

      {createPortal(<div ref={overlayRef} className="site-menu-overlay" data-open={isOpen} aria-hidden={!isOpen}>
        <button type="button" aria-label="Close menu" onClick={() => setIsOpen(false)} tabIndex={-1} className="site-menu-scrim" style={{ opacity: isOpen ? 1 : 0 }} />
        <aside
          ref={menuRef}
          id="site-menu"
          role="dialog"
          aria-modal={isOpen ? "true" : undefined}
          aria-label="Site navigation"
          inert={!isOpen}
          className="site-menu-panel"
          onTransitionEnd={(event) => {
            if (!isOpen && event.target === event.currentTarget && event.propertyName === "width") finishSelection();
          }}
        >
          <div ref={menuContentRef} className="site-menu-panel-content">
          <div className="site-menu-inner">
            <div className="site-menu-topline">
              <span>Navigation</span>
              <span>{siteName}</span>
            </div>

            <div className="site-menu-layout">
              <nav className="site-menu-nav" aria-label="Primary navigation">
                <ol>
                  {items.map(({ label, action }, index) => {
                    const isCurrent = label === currentPage;
                    return (
                      <li key={label}>
                        <button type="button" onClick={() => selectItem(action)} aria-current={isCurrent ? "page" : undefined} className="site-menu-link">
                          <span className="site-menu-number">{String(index + 1).padStart(2, "0")}</span>
                          <span className="site-menu-label">{label}</span>
                          <ArrowUpRight className="site-menu-arrow" strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="site-menu-contact">
                <div>
                  <p className="site-menu-kicker">Contact</p>
                  <a href={`mailto:${contactEmail}`} className="site-menu-detail">{contactEmail}</a>
                  <a href="tel:09972504710" className="site-menu-detail">09972504710</a>
                  <p className="site-menu-location">Philippines / English</p>
                </div>

                <div className="site-menu-bottom">
                  <a href={`mailto:${contactEmail}?subject=Project%20inquiry`} className="site-menu-cta">
                    Start a project
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <div className="site-menu-appearance">
                    <div>
                      <p className="site-menu-kicker">Theme</p>
                      <p className="site-menu-mode">{isDark ? "Dark mode" : "Light mode"}</p>
                    </div>
                    <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </aside>
        <div ref={selectionRef} className="site-menu-selection" aria-hidden="true"><i /><i /><i /><i /></div>
        <div ref={cursorRef} className="site-menu-drawing-cursor" aria-hidden="true">
          <svg viewBox="0 0 28 32" fill="none">
            <path d="M2 2 23 14l-9 2-4 11L2 2Z" fill="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>
      </div>, document.body)}
    </>
  );
}
