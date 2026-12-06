"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import FigmaBoundingBox from "./FigmaBoundingBox";
import ProjectDialog from "./ProjectDialog";
import { projects } from "../data/projects";
import { siteName } from "../config";

export default function ProjectsPage({ onBack, onProjects }) {
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);

  const goToSection = (event, section) => {
    event.preventDefault();
    onBack(section);
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f4f1] bg-[radial-gradient(#d4d4d0_1px,transparent_1px)] [background-size:16px_16px] dark:bg-zinc-900 dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)]">
      {/* Top Navigation - Fixed */}
      <header className="fixed top-0 left-0 right-0 h-20 z-50 bg-[#f4f4f1]/60 backdrop-blur-md dark:bg-zinc-900/60">
        <div className="max-w-5xl mx-auto px-6 h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Figma-style breadcrumb brand - returns home */}
          <a
            href="#"
            onClick={onBack}
            className="flex items-center gap-2.5 select-none cursor-pointer justify-self-start" aria-label="Back to Portfolio"
          >
            <div className="flex items-center gap-1.5 text-sm tracking-tight">
              <span className="font-semibold text-zinc-950 dark:text-zinc-100">{siteName}</span>
              <span className="text-zinc-400 font-normal dark:text-zinc-500">/</span>
              <span className="text-zinc-400 font-normal dark:text-zinc-500">Portfolio</span>
            </div>
          </a>

          {/* Center - Navigation Links */}
          <nav className="hidden md:flex items-center justify-center gap-7 justify-self-center" aria-label="Main navigation">
            <a
              href="#"
              onClick={onProjects}
              className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer dark:text-zinc-100 dark:hover:text-zinc-300"
            >
              Projects
            </a>
            <a
              href="#services"
              onClick={(event) => goToSection(event, "#services")}
              className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer dark:text-zinc-100 dark:hover:text-zinc-300"
            >
              Services
            </a>
            <a
              href="#about"
              onClick={(event) => goToSection(event, "#about")}
              className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer dark:text-zinc-100 dark:hover:text-zinc-300"
            >
              About me
            </a>
            <a
              href="#testimonials"
              onClick={(event) => goToSection(event, "#testimonials")}
              className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer dark:text-zinc-100 dark:hover:text-zinc-300"
            >
              Testimonials
            </a>
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 pt-32 py-16">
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
          <FigmaBoundingBox color="green" dimensions="Text · Geist Semibold">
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
            <span>2025 – 2026</span>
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
              {/* Part A — Top Figma Artboard Frame Label */}
              <p className="font-mono text-xs text-zinc-500 mb-2.5 dark:text-zinc-400">
                {project.frameLabel}
              </p>

              {/* Part B — Project Preview Image (FigmaBoundingBox hover reveals frame over text+image) */}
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

              {/* Part C — Metadata, Title & Summary */}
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
