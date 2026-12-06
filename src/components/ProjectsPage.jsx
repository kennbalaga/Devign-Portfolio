"use client";

import { useEffect, useState } from "react";
import FigmaBoundingBox from "./FigmaBoundingBox";
import FigmaRulers from "./FigmaRulers";

const projects = [
  {
    id: 1,
    frameLabel: "FitHub — 1440",
    metadata: "FitHub · Web App · 2026",
    title: "Peer-to-peer gym booking",
    description:
      "A seamless booking interface connecting local fitness centers with everyday athletes.",
    image: "https://picsum.photos/seed/fithub/800/500.jpg",
  },
  {
    id: 2,
    frameLabel: "Clazo — Mobile",
    metadata: "Clazo · Social Platform · 2026",
    title: "Course-based social network",
    description:
      "An interactive academic community platform designed for real-time student collaboration.",
    image: "https://picsum.photos/seed/clazo/800/500.jpg",
  },
  {
    id: 3,
    frameLabel: "Workforce-Analytics — 1440",
    metadata: "HRMS Portal · Dashboard UI · 2026",
    title: "Workforce & attendance analytics",
    description:
      "A unified dashboard turning complex attendance logs into clear, actionable visual insights.",
    image: "https://picsum.photos/seed/workforce/800/500.jpg",
  },
  {
    id: 4,
    frameLabel: "Unmark-Studio — 1440",
    metadata: "Unmark · Brand & Web · 2025",
    title: "Minimalist brand identity system",
    description:
      "A stripped-back visual language and web experience built for maximum clarity.",
    image: "https://picsum.photos/seed/unmark-studio/800/500.jpg",
  },
];

export default function ProjectsPage({ onBack, onProjects }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#f4f4f1] bg-[radial-gradient(#d4d4d0_1px,transparent_1px)] [background-size:16px_16px] dark:bg-zinc-900 dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)]">
      {/* Top Navigation - Fixed */}
      <header className="fixed top-0 left-0 right-0 h-20 z-50 bg-[#f4f4f1]/90 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Figma-style breadcrumb brand - returns home */}
          <a
            href="#"
            onClick={onBack}
            className="flex items-center gap-2.5 select-none cursor-pointer" aria-label="Back to Portfolio"
          >
            <div className="flex items-center gap-1.5 text-sm tracking-tight">
              <span className="font-semibold text-zinc-950">DEVIGN</span>
              <span className="text-zinc-400 font-normal">/</span>
              <span className="text-zinc-400 font-normal">Portfolio</span>
            </div>
          </a>

          {/* Center - Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            <a
              href="#"
              onClick={onProjects}
              className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer"
            >
              Projects
            </a>
            <a href="#services" className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer">
              Services
            </a>
            <a href="#about" className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer">
              About me
            </a>
            <a href="#testimonials" className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer">
              Testimonials
            </a>
          </nav>

          {/* Right Side - CTA Button */}
          <FigmaBoundingBox className="overflow-visible">
            <a href="#contact" className="bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200/90 px-5 py-3 rounded-xl font-medium text-sm inline-flex items-center gap-2.5 shadow-xs transition-all">
              <svg className="w-4 h-4 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3h-11a2 2 0 012-2V5a2 2 0 012-2h11" />
              </svg>
              Contact me
            </a>
          </FigmaBoundingBox>
        </div>
      </header>
      <FigmaRulers />

      <div className="max-w-5xl mx-auto px-6 pt-32 py-16">
        {/* Top Figma Frame Breadcrumb */}
        <div className={`flex items-center gap-2 font-mono text-xs md:text-sm uppercase mb-6 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <span
            className="text-zinc-400 hover:text-zinc-900 cursor-pointer transition-colors"
            onClick={onBack}
          >
            Portfolio
          </span>
          <span className="text-zinc-300">/</span>
          <span className="text-[#10b981] font-medium">Work</span>
        </div>

        {/* "Selected work" Hero Heading (green Figma frame + pill badge) */}
        <div className={`${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <FigmaBoundingBox color="green" dimensions="Text · Geist Semibold">
            <h1 className="font-display uppercase text-zinc-950 tracking-tight leading-[0.92] select-none text-6xl sm:text-7xl md:text-[88px]">
              Selected work
            </h1>
          </FigmaBoundingBox>
        </div>

        {/* Two-Column Intro & Metadata Bar */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mt-12 pb-16 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <div className="lg:col-span-6">
            <p className="text-lg md:text-[22px] text-zinc-900 leading-snug tracking-tight font-normal max-w-lg">
              Four featured builds, from fitness booking to workforce analytics. Each project is laid out like the file it came from: the architecture, the interface, the execution, and how it performs.
            </p>
          </div>
          <div className="lg:col-span-6 border-t border-zinc-300/90 pt-4 grid grid-cols-3 gap-4 font-mono text-xs uppercase tracking-wider text-zinc-600">
            <span>4 PROJECTS</span>
            <span>2025 – 2026</span>
            <span>WEB APPS, SOCIAL, HRMS, BRANDING</span>
          </div>
        </div>

        {/* 2x2 Project Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 items-start">
          {projects.map((project, index) => (
            <div key={project.id} className={`flex flex-col items-start text-left group ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
              {/* Part A — Top Figma Artboard Frame Label */}
              <p className="font-mono text-xs text-zinc-500 mb-2.5">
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
                <p className="font-mono text-xs text-zinc-500 mb-1.5">
                  {project.metadata}
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-zinc-950 tracking-tight mb-1.5">
                  {project.title}
                </h3>
                <p className="text-sm md:text-base text-zinc-500 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
