"use client";

import ScrollReveal from "./ScrollReveal";
import FigmaBoundingBox from "./FigmaBoundingBox";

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

export default function ProjectShowcase() {
  return (
    <section id="projects" className="w-full py-16 md:py-20 px-6">
      <div className="max-w-[1128px] mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <ScrollReveal delay={200}>
            <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-3">
              SELECTED PROJECTS
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-1 leading-none">
                <h2 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl tracking-tight text-zinc-950">
                  DESIGNED WITH CLARITY.
                </h2>
                <h3 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl tracking-tight text-zinc-950">
                  ENGINEERED TO SCALE.
                </h3>
              </div>
              <p className="text-sm md:text-base text-zinc-500">
                Each frame opens the live project overview.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* 2x2 Project Frame Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 items-start">
          {projects.map((project) => (
            <ScrollReveal key={project.id} delay={400}>
              <div className="flex flex-col items-start text-left group">
                {/* Part A — Figma Artboard Frame Label */}
                <p className="font-mono text-xs md:text-sm text-zinc-500 tracking-tight select-none mb-2.5">
                  {project.frameLabel}
                </p>

                {/* Part B — Project Preview Card with FigmaBoundingBox Hover */}
                <FigmaBoundingBox className="w-full">
                  <div className="w-full aspect-[16/10] overflow-hidden rounded-lg transition-transform duration-300">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover rounded shadow-sm group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = `https://picsum.photos/800/500.jpg?blur=2&seed=${project.id}`;
                      }}
                    />
                  </div>
                </FigmaBoundingBox>

                {/* Part C — Metadata, Title & Summary */}
                <div className="mt-5 flex flex-col items-start text-left">
                  <p className="font-mono text-xs md:text-[13px] text-zinc-500 mb-2">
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
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
