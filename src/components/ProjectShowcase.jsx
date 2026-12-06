"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import FigmaBoundingBox from "./FigmaBoundingBox";
import ProjectDialog from "./ProjectDialog";
import { projects } from "../data/projects";

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <section id="projects" className="w-full py-16 md:py-20 px-10 md:px-20">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <ScrollReveal delay={200}>
            <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-3 dark:text-zinc-400">
              SELECTED PROJECTS
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-1 leading-none">
                <h2 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl tracking-tight text-zinc-950 dark:text-zinc-100">
                  DESIGNED WITH CLARITY.
                </h2>
                <h3 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl tracking-tight text-zinc-950 dark:text-zinc-100">
                  ENGINEERED TO SCALE.
                </h3>
              </div>
              <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400">
                Select a frame to open the project overview.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* 2x2 Project Frame Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 items-start">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={400}>
              <article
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
                className="group relative flex w-full cursor-pointer flex-col items-start rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f4f1] dark:focus-visible:ring-offset-zinc-900"
              >
                {/* Part A â€” Figma Artboard Frame Label */}
                <p className="font-mono text-xs md:text-sm text-zinc-500 tracking-tight select-none mb-2.5 dark:text-zinc-400">
                  {project.frameLabel}
                </p>

                {/* Part B â€” Project Preview Card with FigmaBoundingBox Hover */}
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

                {/* Part C â€” Metadata, Title & Summary */}
                <div className="mt-5 flex flex-col items-start text-left">
                  <p className="font-mono text-xs md:text-[13px] text-zinc-500 mb-2 dark:text-zinc-400">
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
            </ScrollReveal>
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
    </section>
  );
}





