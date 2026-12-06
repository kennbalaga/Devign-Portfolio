"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import FigmaBoundingBox from "./FigmaBoundingBox";
import ProjectDialog from "./ProjectDialog";
import { projects } from "../data/projects";
import { siteName, contactEmail } from "../config";
import { getLenis } from "../hooks/useLenis";

export default function ProjectsPage({ onBack, onProjects }) {
  const [activeProject, setActiveProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeProject = useCallback(() => setActiveProject(null), []);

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

  const goToSection = (event, section) => {
    event.preventDefault();
    onBack(section);
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f4f1] bg-[radial-gradient(#d4d4d0_1px,transparent_1px)] [background-size:16px_16px] dark:bg-zinc-900 dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)]">
      {/* Top Navigation - Fixed */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
        <div className="w-full px-10 md:px-20 lg:px-16 h-20 flex items-center justify-between">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); onBack(); }}
            className="font-display uppercase text-[18px] md:text-[20px] tracking-[0.01em] text-[#141414] dark:text-zinc-100 select-none"
            aria-label="Back to Portfolio"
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
              {[
                { label: "Home", action: () => { setMenuOpen(false); onBack(); } },
                { label: "Projects", action: () => { setMenuOpen(false); onProjects(); } },
                { label: "Services", action: (e) => { setMenuOpen(false); goToSection(e, "#services"); } },
                { label: "About me", action: (e) => { setMenuOpen(false); goToSection(e, "#about"); } },
                { label: "Testimonials", action: (e) => { setMenuOpen(false); goToSection(e, "#testimonials"); } },
              ].map((item, i) => (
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
            </div>
          </div>
        </aside>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 pt-32 py-16">
        {/* Top Figma Frame Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs md:text-sm uppercase mb-6 animate-fade-in">
          <span
            className="text-zinc-400 hover:text-zinc-900 cursor-pointer transition-colors dark:text-zinc-500 dark:hover:text-zinc-100"
            onClick={onBack}
          >
            Portfolio
          </span>
          <span className="text-zinc-300 dark:text-zinc-600">/</span>
          <span className="text-[#10b981] font-medium">Work</span>
        </div>

        {/* "Selected work" Hero Heading (green Figma frame + pill badge) */}
        <div className="animate-fade-in">
          <FigmaBoundingBox color="green" dimensions="Text Â· Geist Semibold">
            <h1 className="font-display uppercase text-zinc-950 tracking-tight leading-[0.92] select-none text-6xl sm:text-7xl md:text-[88px] dark:text-zinc-100">
              Selected work
            </h1>
          </FigmaBoundingBox>
        </div>

        {/* Two-Column Intro & Metadata Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mt-12 pb-16 animate-fade-in">
          <div className="lg:col-span-6">
            <p className="text-lg md:text-[22px] text-zinc-900 leading-snug tracking-tight font-normal max-w-lg dark:text-zinc-100">
              {projects.length} featured builds, from fitness booking to workforce analytics. Each project is laid out like the file it came from: the architecture, the interface, the execution, and how it performs.
            </p>
          </div>
          <div className="lg:col-span-6 border-t border-zinc-300/90 pt-4 grid grid-cols-3 gap-4 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
            <span>{projects.length} PROJECTS</span>
            <span>2025 â€“ 2026</span>
            <span>WEB APPS, SOCIAL, HRMS, BRANDING</span>
          </div>
        </div>

        {/* 2x2 Project Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 items-start">
          {projects.map((project, index) => (
            <article
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`Open ${project.title} project overview`}
              aria-haspopup="dialog"
              onClick={() => setActiveProject({ project, index })}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveProject({ project, index });
                }
              }}
              className="group relative flex cursor-pointer flex-col items-start rounded-lg text-left animate-fade-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f4f1] dark:focus-visible:ring-offset-zinc-900"
            >
              {/* Part A â€” Top Figma Artboard Frame Label */}
              <p className="font-mono text-xs text-zinc-500 mb-2.5 dark:text-zinc-400">
                {project.frameLabel}
              </p>

              {/* Part B â€” Project Preview Image (FigmaBoundingBox hover reveals frame over text+image) */}
              <FigmaBoundingBox className="w-full">
                <div className="w-full aspect-[16/10] rounded-xl overflow-hidden shadow-xs">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/800/500.jpg?blur=2&seed=${project.id}`;
                    }}
                  />
                </div>
              </FigmaBoundingBox>

              {/* Part C â€” Metadata, Title & Summary */}
              <div className="mt-4 flex flex-col items-start text-left">
                <p className="font-mono text-xs text-zinc-500 mb-1.5 dark:text-zinc-400">
                  {project.metadata}
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-zinc-950 tracking-tight mb-1.5 dark:text-zinc-100">
                  {project.title}
                </h3>
                <p className="text-sm md:text-base text-zinc-500 leading-relaxed dark:text-zinc-400">
                  {project.description}
                </p>
                <span className="mt-3 inline-flex -translate-x-1 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 dark:text-zinc-400">
                  Open overview
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectDialog
          project={activeProject.project}
          index={activeProject.index}
          total={projects.length}
          onClose={closeProject}
        />
      )}
    </div>
  );
}



