"use client";

import ScrollReveal from "./ScrollReveal";
import FigmaBoundingBox from "./FigmaBoundingBox";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    category: "Brand Direction",
    title: "Brand Identity Design",
    description:
      "Ensuring every pixel and visual concept doesn't just look stunning, but tells a powerful story about your brand.",
    tags: ["Visual Identity", "Typography", "Art Direction"],
    image: "https://picsum.photos/seed/brand-direction/800/1000.jpg",
  },
  {
    number: "02",
    category: "Interface Systems",
    title: "UI/UX Design",
    description:
      "Designing intuitive, user-centered interfaces and scalable design systems for modern web applications.",
    tags: ["Wireframing", "Design Systems", "Prototyping"],
    image: "https://picsum.photos/seed/interface-systems/800/1000.jpg",
  },
  {
    number: "03",
    category: "Engineering",
    title: "Front-End Development",
    description:
      "Building responsive, high-performance front-end architectures with clean code and seamless interactions.",
    tags: ["React & Tailwind", "Framer", "Web Apps"],
    image: "https://picsum.photos/seed/engineering/800/1000.jpg",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-16 md:py-20 px-10 md:px-20">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-1 leading-none">
            <ScrollReveal delay={200}>
              <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-3">
                WHAT I DO
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <h2 className="font-display uppercase tracking-tight text-3xl md:text-4xl lg:text-5xl text-zinc-950 leading-[0.95] dark:text-zinc-100">
                CRAFTED INTERFACES.
              </h2>
              <h3 className="font-display uppercase tracking-tight text-3xl md:text-4xl lg:text-5xl text-zinc-950 leading-[0.95] dark:text-zinc-100">
                BUILT FOR IMPACT.
              </h3>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={400}>
            <p className="text-sm md:text-base text-zinc-500">
              Hover each card to explore deliverables.
            </p>
          </ScrollReveal>
        </div>

        {/* 3-Column Vertical Portrait Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {services.map((service) => (
            <ScrollReveal key={service.title} delay={500}>
              <FigmaBoundingBox className="w-full">
                <div className="group relative w-full h-[500px] rounded-2xl overflow-hidden flex flex-col justify-end p-6 md:p-8 select-none">
                  {/* Full-Bleed Background Image */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/800/1000.jpg?blur=2&seed=${service.title}`;
                    }}
                  />

                  {/* Bottom Gradient Scrim â€” for text legibility (consistent, no hover pop) */}
                  <div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/80 via-black/35 to-transparent transition-all duration-500 pointer-events-none dark:from-zinc-900/90 dark:via-zinc-900/50"
                  />

                  {/* Content Wrapper â€” pinned to bottom */}
                  <div className="relative z-10 w-full flex flex-col justify-end transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    {/* Top Header Row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-white/80 tracking-tight mb-2 block">
                          {service.number} Â· {service.category}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight tracking-tight dark:text-zinc-100">
                          {service.title}
                        </h3>
                      </div>
                      <button
                        className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-180"
                        aria-label="Expand service details"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Accordion Reveal â€” Grid Row Transition */}
                    <div
                      className="grid grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      <div className="overflow-hidden">
                        <p className="pt-4 text-sm text-white/80 leading-relaxed dark:text-zinc-200">
                          {service.description}
                        </p>
                        <div className="pt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-white/90 tracking-tight dark:text-zinc-300">
                          {service.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FigmaBoundingBox>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}





