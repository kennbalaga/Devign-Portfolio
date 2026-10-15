"use client";

import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    index: "01",
    title: "MERAKI",
    category: "Brand Identity",
    year: "2024",
    image: "https://picsum.photos/seed/meraki/600/750.jpg",
  },
  {
    index: "02",
    title: "UNMARK",
    category: "Brand Identity",
    year: "2025",
    image: "https://picsum.photos/seed/unmark/600/750.jpg",
  },
  {
    index: "03",
    title: "VOID",
    category: "Art Direction",
    year: "2023",
    image: "https://picsum.photos/seed/void/600/750.jpg",
  },
];

function ProjectShowcase() {
  return (
    <section id="projects" className="w-full py-12 md:py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <ScrollReveal delay={200}>
            <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-4">
              SELECTED WORK
            </p>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-zinc-950">
              PROJECT SHOWCASE
            </h2>
          </ScrollReveal>
        </div>

        {/* Gallery */}
        <div className="relative">
          <div className="flex items-center justify-center gap-2 md:gap-6">
            {projects.map((project, index) => (
              <ScrollReveal key={project.index} delay={600 + index * 200}>
                <ProjectCard
                  project={project}
                  index={index}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const baseScale = 1;
  const hoverScale = 1.05;
  const cardWidth = "360px";

  return (
    <article
      className="relative group flex-shrink-0 transition-all duration-500 ease-out cursor-pointer"
      style={{
        zIndex: 10,
        opacity: 1,
        filter: "grayscale(100%)",
        transform: `scale(${baseScale})`,
        width: cardWidth,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = `scale(${hoverScale})`;
        e.currentTarget.style.filter = "grayscale(0%)";
        e.currentTarget.style.zIndex = "50";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = `scale(${baseScale})`;
        e.currentTarget.style.filter = "grayscale(100%)";
        e.currentTarget.style.zIndex = "10";
      }}
    >
      {/* Image Container - No rounded corners */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Metadata - Outside the image, below the card */}
      <div className="mt-4 flex items-center justify-between opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
        <div className="flex flex-col items-start gap-1">
          <span className="font-display text-xs tracking-widest uppercase text-zinc-400">
            {project.index}
          </span>
          <h3 className="font-display text-xl md:text-2xl tracking-tight leading-[0.95] text-zinc-950">
            {project.title}
          </h3>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="font-body text-xs tracking-widest uppercase text-zinc-500">
            {project.category}
          </span>
          <span className="font-body text-xs tracking-widest uppercase text-zinc-500">
            {project.year}
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProjectShowcase;