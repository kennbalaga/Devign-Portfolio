import { useState, useEffect, useRef } from "react";
import useLenis, { getLenis } from "./hooks/useLenis";
import useTheme from "./hooks/useTheme";
import ServicesSection from "./components/ServicesSection";
import ProjectShowcase from "./components/ProjectShowcase";
import AboutSection from "./components/AboutSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import FigmaBoundingBox from "./components/FigmaBoundingBox";
import ProjectsPage from "./components/ProjectsPage";
import LoadingScreen from "./components/LoadingScreen";
import ThemeToggle from "./components/ThemeToggle";
import { siteName, siteTitle, contactEmail } from "./config";

function App() {
  useLenis();
  const [isDark, toggleTheme] = useTheme();
  const [view, setView] = useState("home");
  const [status, setStatus] = useState(
    import.meta.env.VITE_SHOW_PRELOADER !== "false" ? "loading" : "ready"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const pendingSectionRef = useRef(null);

  useEffect(() => {
    document.title = siteTitle;
  }, []);

  useEffect(() => {
    if (view !== "home" || !pendingSectionRef.current) return;

    const target = pendingSectionRef.current;
    pendingSectionRef.current = null;

    const frame = requestAnimationFrame(() => {
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(target, { offset: -80 });
      } else {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [view]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const lenis = getLenis();
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const goProjects = () => setView("projects");
  const goHome = (target) => {
    if (typeof target === "string") {
      pendingSectionRef.current = target;
    }
    setView("home");
  };

  const handleLoadingComplete = () => setStatus("ready");

  const menuItems = [
    { label: "Home", action: () => { setMenuOpen(false); goHome(); const lenis = getLenis(); if (lenis) { lenis.scrollTo(0); } else { window.scrollTo({ top: 0, behavior: "smooth" }); } } },
    { label: "Projects", action: () => { setMenuOpen(false); goProjects(); } },
    { label: "Services", action: () => { setMenuOpen(false); goHome("#services"); } },
    { label: "About me", action: () => { setMenuOpen(false); goHome("#about"); } },
    { label: "Testimonials", action: () => { setMenuOpen(false); goHome("#testimonials"); } },
    { label: "Contact", action: () => { setMenuOpen(false); goHome("#contact"); } },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Canvas Background is set via CSS on body */}
      
      {status === "loading" && import.meta.env.VITE_SHOW_PRELOADER !== "false" ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        view === "projects" ? (
          <ProjectsPage onBack={goHome} onProjects={goProjects} />
        ) : (
        <>
          {/* Top Navigation - Fixed */}
          <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
            <div className="w-full px-10 md:px-20 lg:px-16 h-20 flex items-center justify-between">
              <a
                href="#"
                className="font-display uppercase text-[18px] md:text-[20px] tracking-[0.01em] text-[#141414] dark:text-zinc-100 select-none"
                aria-label={`${siteName} home`}
              >
                {siteName}
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-transform hover:scale-[1.02] dark:bg-zinc-800"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="site-drawer"
              >
                <span className="flex flex-col items-center justify-center gap-[5px]" aria-hidden="true">
                  <span className="block w-[14px] h-px bg-[#141414] dark:bg-zinc-100" />
                  <span className="block w-[14px] h-px bg-[#141414] dark:bg-zinc-100" />
                </span>
              </button>
            </div>
          </header>

          {/* Navigation Drawer */}
          <div className={`fixed inset-0 z-[60] ${menuOpen ? "" : "pointer-events-none"}`} aria-hidden={!menuOpen}>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-[#141414]/20 transition-opacity duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ opacity: menuOpen ? 1 : 0 }}
              tabIndex={menuOpen ? 0 : -1}
            />
            <aside
              id="site-drawer"
              className="absolute top-0 right-0 h-full w-[min(420px,100vw)] bg-[#F7F3EE] text-[#141414] shadow-[-8px_0_30px_rgba(0,0,0,0.06)] flex flex-col transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-zinc-900 dark:text-zinc-100"
              style={{ transform: menuOpen ? "translateX(0)" : "translateX(100%)" }}
              aria-label="Site navigation"
            >
              <div className="h-20 px-6 md:px-8 flex items-center border-b border-[rgba(20,20,20,0.08)] dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="w-10 h-10 -ml-2 inline-flex items-center justify-center text-[#141414]/80 hover:text-[#141414] transition-colors dark:text-zinc-300 dark:hover:text-zinc-100"
                  aria-label="Close menu"
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>

              <nav className="px-6 md:px-8 pt-8 pb-6 flex-1 overflow-y-auto" aria-label="Primary navigation">
                <ul className="flex flex-col">
                  {menuItems.map((item, i) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={item.action}
                        tabIndex={menuOpen ? 0 : -1}
                        className="group w-full flex items-center justify-between py-4 text-left"
                        style={{
                          opacity: menuOpen ? 1 : 0,
                          transform: menuOpen ? "translateY(0)" : "translateY(10px)",
                          transition: `opacity 450ms cubic-bezier(0.22, 1, 0.36, 1) ${menuOpen ? 80 + i * 45 : 0}ms, transform 450ms cubic-bezier(0.22, 1, 0.36, 1) ${menuOpen ? 80 + i * 45 : 0}ms`,
                        }}
                      >
                        <span className="font-body text-[15px] md:text-base tracking-[0.01em] text-[#141414] dark:text-zinc-100">{item.label}</span>
                        <span className="text-[#141414]/55 dark:text-zinc-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true">â€º</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="px-6 md:px-8 pb-8">
                <div className="border-t border-[rgba(20,20,20,0.1)] dark:border-zinc-800 pt-6">
                  <p className="font-display uppercase text-xl tracking-[0.01em] text-[#141414] dark:text-zinc-100">{siteName}</p>
                  <a
                    href={`mailto:${contactEmail}`}
                    tabIndex={menuOpen ? 0 : -1}
                    className="mt-3 inline-block text-sm text-[#141414]/75 hover:text-[#141414] transition-colors duration-300 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    Get in touch
                  </a>
                  <p className="mt-2 text-xs text-[#141414]/45 dark:text-zinc-500">Philippines Â· English</p>

                  <div className="mt-6 flex items-center gap-5 text-[#141414]/55 dark:text-zinc-400">
                    <a href="#" tabIndex={menuOpen ? 0 : -1} aria-label="LinkedIn" className="hover:text-[#141414] transition-colors duration-300 dark:hover:text-zinc-100">
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM6.814 20.452H3.861V9h2.953v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                    <a href="#" tabIndex={menuOpen ? 0 : -1} aria-label="GitHub" className="hover:text-[#141414] transition-colors duration-300 dark:hover:text-zinc-100">
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                    </a>
                    <a href="#" tabIndex={menuOpen ? 0 : -1} aria-label="Dribbble" className="hover:text-[#141414] transition-colors duration-300 dark:hover:text-zinc-100">
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z"/></svg>
                    </a>
                    <a href="#" tabIndex={menuOpen ? 0 : -1} aria-label="Behance" className="hover:text-[#141414] transition-colors duration-300 dark:hover:text-zinc-100">
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.2 7.2H3.5v9.1h3.9c2.2 0 3.7-1.1 3.7-2.8 0-1.3-.8-2.2-2.1-2.5 1-.3 1.6-1.1 1.6-2.1 0-1.6-1.2-2.7-3.4-2.7Zm-.2 3.8H5.4V8.8H7c.9 0 1.4.4 1.4 1.1 0 .7-.5 1.1-1.4 1.1Zm.2 3.7H5.4v-2.3h1.8c1 0 1.6.4 1.6 1.1 0 .8-.6 1.2-1.6 1.2ZM13 8h6v1.2h-6V8Zm5.8 5.2c0-1.8-1.2-3.2-3.2-3.2s-3.3 1.4-3.3 3.4c0 2 1.3 3.4 3.4 3.4 1.4 0 2.5-.7 2.9-1.9h-1.8c-.2.4-.6.6-1.1.6-.8 0-1.4-.5-1.5-1.4h4.6v-.9Zm-4.6-.2c.2-.9.7-1.4 1.5-1.4.8 0 1.3.5 1.4 1.4h-2.9Z"/></svg>
                    </a>
                  </div>

                  <div className="mt-6 flex items-center justify-between text-xs text-[#141414]/45 dark:text-zinc-500">
                    <span>Theme</span>
                    <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Main Content */}
          <div className="pt-20">
ï»¿        {/* Hero Section */}
        <main className="relative min-h-[calc(100vh-5rem)] w-full flex flex-col items-center justify-center px-2 md:px-4 py-16 md:py-24">
          <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto relative z-10">
            {/* Status Badge */}
            <ScrollReveal delay={200}>
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow"></div>
                </div>
                <span className="font-body text-xs tracking-widest uppercase text-zinc-500 dark:text-zinc-400">AVAILABLE FOR WORK</span>
              </div>
            </ScrollReveal>

            {/* Main Hero Typography */}
            <ScrollReveal delay={300}>
              <FigmaBoundingBox className="overflow-visible px-4 py-1">
                <div className="relative inline-block">
                  <h1
                    className="font-display uppercase text-zinc-950 tracking-tight select-none dark:text-zinc-100"
                    style={{ fontSize: 'clamp(1.9rem, 6.2vw, 7rem)', lineHeight: 0.92, letterSpacing: '0.01em' }}
                  >
                    <span className="block whitespace-nowrap">Designing With Purpose</span>
                    <span className="block whitespace-nowrap">Coding With Precision</span>
                  </h1>
                </div>
              </FigmaBoundingBox>
            </ScrollReveal>

            {/* Subheading */}
            <ScrollReveal delay={400}>
              <p className="mt-8 font-body text-zinc-500 uppercase tracking-wider leading-relaxed text-center max-w-[700px] px-4 dark:text-zinc-400" style={{ fontSize: 'clamp(0.75rem, 1.2vw, 1rem)', lineHeight: 1.6 }}>
                SPECIALIZED IN DESIGNING AND DEVELOPING RESPONSIVE WEB
                <br />
                INTERFACES THAT BALANCE AESTHETICS, USABILITY, AND PERFORMANCE
              </p>
            </ScrollReveal>

            {/* Dual CTA Button Group */}
            <ScrollReveal delay={500}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <FigmaBoundingBox className="overflow-visible">
                  <button
                    onClick={goProjects}
                    className="bg-[#0f0f11] hover:bg-zinc-800 text-white px-5 py-3 rounded-xl font-medium text-sm inline-flex items-center gap-2.5 shadow-sm transition-all cursor-pointer"
                  >
                    See projects
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </FigmaBoundingBox>

                <FigmaBoundingBox className="overflow-visible">
                  <button className="bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200/90 px-5 py-3 rounded-xl font-medium text-sm inline-flex items-center gap-2.5 shadow-xs transition-all">
                    <svg className="w-4 h-4 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3h-11a2 2 0 012-2V5a2 2 0 012-2h11" />
                    </svg>
                    Contact me
                  </button>
                </FigmaBoundingBox>
              </div>
            </ScrollReveal>

            {/* Infinite Client Logo Carousel */}
            <ScrollReveal delay={600}>
              <div className="mt-6 w-full max-w-xl mx-auto overflow-hidden relative pt-4">
                <div className="absolute inset-0 pointer-events-none" style={{
                  maskImage: 'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent, black 18%, black 82%, transparent)'
                }} />
                <div className="flex w-max items-center gap-12 animate-marquee" style={{ animationDuration: '20s' }}>
                  <div className="flex items-center gap-12 shrink-0">
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 5v14H5V5h14m0-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />
                      </svg>
                      Taskgen
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Trackly
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                      </svg>
                      Finte
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      Proofly
                    </span>
                  </div>
                  <div className="flex items-center gap-12 shrink-0">
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 5v14H5V5h14m0-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />
                      </svg>
                      Taskgen
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Trackly
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                      </svg>
                      Finte
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      Proofly
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="absolute bottom-8 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 w-full">
            <span className="font-body text-xs tracking-widest uppercase text-zinc-400 dark:text-zinc-500">SCROLL TO EXPLORE</span>
            <svg className="w-5 h-5 text-zinc-400 animate-bounce-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </main>


        {/* Project Showcase */}
        <ProjectShowcase />

        {/* Services Section */}
        <ServicesSection />

        {/* Tech Stack Carousel */}
        <section id="tech-stack" className="w-full py-16 md:py-20 px-10 md:px-20">
          <div className="max-w-[1600px] mx-auto">
            <div className="max-w-[1600px] mx-auto mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#10b981] mb-3">
                TECH STACK
              </p>
              <h2 className="font-display uppercase tracking-tight text-3xl md:text-4xl lg:text-5xl text-zinc-950 leading-[0.95] dark:text-zinc-100">
                MY TOOLSET
              </h2>
            </div>
            <div className="max-w-[1600px] mx-auto overflow-hidden relative pt-4">
              <div className="absolute inset-0 pointer-events-none" style={{
                maskImage: 'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 18%, black 82%, transparent)'
              }} />
              <div className="flex w-max items-center gap-12 animate-marquee" style={{ animationDuration: '20s' }}>
                <div className="flex items-center gap-12 shrink-0">
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    React
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Tailwind CSS
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    TypeScript
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Next.js
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Figma
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Framer
                  </span>
                </div>
                <div className="flex items-center gap-12 shrink-0">
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    React
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Tailwind CSS
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    TypeScript
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Next.js
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Figma
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Framer
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Skills Section */}
        <section id="skills" className="w-full py-16 md:py-20 px-10 md:px-20">
          <div className="max-w-[1600px] mx-auto">
            <div className="max-w-[1600px] mx-auto text-center mb-12 md:mb-16">
              <ScrollReveal delay={200}>
                <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-4">
                  SKILLS
                </p>
              </ScrollReveal>
              <ScrollReveal delay={400}>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-zinc-950 dark:text-zinc-100">
                  SKILLS
                </h2>
              </ScrollReveal>
            </div>
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "React / Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Node.js",
                "GraphQL",
                "PostgreSQL",
                "Figma",
                "Git / CI-CD"
              ].map((skill, index) => (
                <ScrollReveal key={skill} delay={600 + index * 50}>
                  <div className="p-6 bg-zinc-100 border border-zinc-200/80 hover:border-zinc-300 transition-colors rounded-2xl dark:bg-zinc-800 dark:border-zinc-700 dark:hover:border-zinc-600">
                    <p className="font-body text-zinc-600 dark:text-zinc-300">{skill}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-16 md:py-20 px-10 md:px-20">
          <div className="max-w-[1600px] mx-auto">
            <div className="max-w-[1600px] mx-auto text-center mb-8">
              <ScrollReveal delay={200}>
                <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-3">
                  CONTACT
                </p>
              </ScrollReveal>
              <ScrollReveal delay={400}>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-zinc-950 mb-6 dark:text-zinc-100">
                  CONTACT
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={600}>
                <p className="font-body text-zinc-500 leading-relaxed text-base md:text-lg mb-8 max-w-xl mx-auto">
                  Always open to discussing new projects, creative ideas, or opportunities to be part of something meaningful.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={800}>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-black transition-colors duration-200 dark:text-zinc-400 dark:hover:text-white"
                >
                  {contactEmail}
                  <svg className="w-4 h-4 transition-transform duration-200 hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3-3m3-3h-11a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                  </svg>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
        </>
      )
      )
    }
    </div>
  )
}

export default App





