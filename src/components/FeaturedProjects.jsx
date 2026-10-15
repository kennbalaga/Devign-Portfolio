"use client";

import { useState } from "react";

const projects = [
  {
    id: 1,
    tag: "UI/UX DESIGN",
    title: "SAMPLE PROJECTS",
    description: "REDESIGNED THE E-COMMERCE APP TO ENHANCE USER EXPERIENCE. FOCUSED ON SIMPLIFYING NAVIGATION, OPTIMIZING THE CHECKOUT PROCESS, AND INCORPORATING A SLEEK MODERN AESTHETIC THAT DRIVES CONVERSION.",
    expanded: true,
  },
  {
    id: 2,
    tag: "WEB DESIGN",
    title: "SAMPLE PROJECTS",
    description: "BUILT A RESPONSIVE MARKETING WEBSITE FROM THE GROUND UP USING MODERN FRAMEWORKS. PRIORITIZED PERFORMANCE, ACCESSIBILITY, AND CLEAN VISUAL HIERARCHY TO COMMUNICATE BRAND VALUE INSTANTLY.",
    expanded: false,
  },
  {
    id: 3,
    tag: "GRAPHIC DESIGN",
    title: "SAMPLE PROJECTS",
    description: "DEVELOPED A COMPLETE BRAND IDENTITY SYSTEM INCLUDING LOGO, TYPOGRAPHY, COLOR PALETTE, AND BRAND GUIDELINES. ENSURED CONSISTENCY ACROSS DIGITAL AND PRINT TOUCHPOINTS.",
    expanded: false,
  },
];

function ChevronUp({ className = "" }) {
  return (
    <svg className={`w-6 h-6 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
  );
}

function ChevronDown({ className = "" }) {
  return (
    <svg className={`w-6 h-6 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function ProjectCard({ project, index, onToggle }) {
  const isExpanded = project.expanded;
  
  return (
    <button
      onClick={() => onToggle(project.id)}
      className={`relative w-full rounded-2xl overflow-hidden transition-all duration-500 ease-out ${
        isExpanded 
          ? "bg-black text-white shadow-[0_0_40px_rgba(0,255,136,0.1)] border border-white/10" 
          : "bg-zinc-200 text-zinc-900 hover:bg-zinc-300"
      }`}
      style={{ minHeight: isExpanded ? "280px" : "120px" }}
    >
      {/* Category Tag - Top Left */}
      <div className="absolute top-4 left-6 z-10">
        <span className={`text-xs tracking-widest uppercase font-medium border px-3 py-1.5 rounded-full transition-colors ${
          isExpanded 
            ? "border-white/30 text-white hover:border-white/60" 
            : "border-zinc-400 text-zinc-600 hover:border-zinc-500"
        }`}>
          {project.tag}
        </span>
      </div>

      {/* Main Content - Bottom area with title, description, and chevron */}
      <div className="absolute bottom-6 left-6 right-6 top-28 flex flex-col justify-end pr-16">
        {/* Title and Description Stack */}
        <div className="flex-1 flex flex-col justify-end min-h-[120px] text-left">
          <h3 className={`font-display tracking-tight leading-[0.95] text-2xl md:text-3xl lg:text-4xl mb-4 ${!isExpanded ? 'pt-24' : 'pt-6'}`}>
            {project.title}
          </h3>
          {isExpanded && project.description && (
            <p className="font-body text-base leading-relaxed max-w-[500px] opacity-80 text-justify">
              {project.description}
            </p>
          )}
        </div>

        {/* Chevron - Right side, vertically centered between title and description */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center">
          {isExpanded ? (
            <ChevronUp className="text-white/70 transition-transform duration-300" />
          ) : (
            <ChevronDown className="text-zinc-500 transition-transform duration-300" />
          )}
        </div>
      </div>

      {/* Subtle accent line for expanded */}
      {isExpanded && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00FF88]/40 to-transparent" />
      )}
    </button>
  );
}

export default function FeaturedProjects() {
  const [expandedId, setExpandedId] = useState(1);

  const handleToggle = (id) => {
    setExpandedId(id);
  };

  const projectsWithState = projects.map((p) => ({
    ...p,
    expanded: p.id === expandedId,
  }));

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-24">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-display text-white tracking-tight leading-[0.95] text-3xl md:text-4xl lg:text-5xl mb-6">
          FEATURED PROJECTS
        </h2>
        <p className="font-body text-zinc-400 uppercase tracking-wider leading-relaxed text-sm md:text-base">
          THESE SELECTED PROJECTS REFLECT MY PASSION FOR BLENDING STRATEGY WITH CREATIVITY — SOLVING REAL PROBLEMS THROUGH THOUGHTFUL DESIGN AND IMPACTFUL STORYTELLING.
        </p>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {projectsWithState.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </section>
  );
}