import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import useMenuFocus from "../hooks/useMenuFocus";
import { contactEmail, siteName } from "../config";
import ThemeToggle from "./ThemeToggle";
import "./SiteNavigation.css";

export default function SiteNavigation({ items, currentPage, onBrandClick, isDark, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useMenuFocus(isOpen, setIsOpen);
  const menuContentRef = useRef(null);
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
      panel.style.setProperty("--menu-open-height", `${content.getBoundingClientRect().height}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    document.fonts?.ready.then(measure);

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [menuRef]);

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
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-20 w-full max-w-[1560px] items-center justify-between px-6 sm:px-10 lg:px-20">
          <button type="button" onClick={onBrandClick} className="pointer-events-auto font-display text-xl uppercase tracking-tight text-[var(--foreground)]" aria-label={`${siteName} home`}>
            {siteName}
          </button>
          <button type="button" onClick={openMenu} aria-label="Open menu" aria-expanded={isOpen} aria-controls="site-menu" className="site-menu-trigger pointer-events-auto">
            <Menu className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
      </header>

      {createPortal(<div className="site-menu-overlay" data-open={isOpen} aria-hidden={!isOpen}>
        <button type="button" aria-label="Close menu" onClick={() => setIsOpen(false)} tabIndex={isOpen ? 0 : -1} className="site-menu-scrim" style={{ opacity: isOpen ? 1 : 0 }} />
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
          <div className="site-menu-close-row">
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close menu" className="site-menu-close">
              <X className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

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
      </div>, document.body)}
    </>
  );
}
