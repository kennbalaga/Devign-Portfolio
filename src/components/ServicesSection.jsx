"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const services = [
  { number: "01", category: "Brand Direction", title: "Brand Identity Design", description: "Visual identities that give a brand a clear and consistent voice across every touchpoint.", tags: ["Visual Identity", "Typography", "Art Direction"] },
  { number: "02", category: "Interface Systems", title: "UI/UX Design", description: "Thoughtful interfaces and design systems shaped around the people who use them.", tags: ["Wireframing", "Design Systems", "Prototyping"] },
  { number: "03", category: "Engineering", title: "Front-End Development", description: "Responsive, accessible interfaces built with reusable components and careful details.", tags: ["React", "Tailwind CSS", "Web Apps"] },
];

export default function ServicesSection({ showHeading = true }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="services" className={`section-shell ${showHeading ? "" : "pt-0"}`}>
      <div className="section-inner">
        {showHeading && <SectionHeading eyebrow="What I do" title="Crafted interfaces. Built for impact." firstSelectionIndex={0} description="Select a service to see what it includes." />}
        <div className={`${showHeading ? "mt-12 " : ""}grid grid-cols-1 gap-5 md:grid-cols-3`}>
          {services.map((service, index) => {
            const isExpanded = expanded === index;
            return (
              <ScrollReveal key={service.number} delay={index * 80}>
                <article className="surface-card flex min-h-[360px] flex-col overflow-hidden p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs tracking-widest text-[var(--muted)]">{service.number} / {service.category}</span>
                    <span className="h-3 w-3 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <div className="my-auto py-12">
                    <span className="font-display text-7xl leading-none text-[var(--accent)] opacity-30" aria-hidden="true">{service.number}</span>
                    <h3 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">{service.title}</h3>
                  </div>
                  <button type="button" onClick={() => setExpanded(isExpanded ? null : index)} aria-expanded={isExpanded} aria-controls={`service-details-${index}`} className="section-rule inline-flex min-h-11 items-center justify-between gap-4 border-t pt-4 text-left text-sm font-medium">
                    {isExpanded ? "Hide details" : "Explore service"}
                    <ArrowUpRight className={`h-5 w-5 transition-transform ${isExpanded ? "rotate-90" : ""}`} aria-hidden="true" />
                  </button>
                  <div id={`service-details-${index}`} hidden={!isExpanded} className="section-copy pt-4 text-sm">
                    <p>{service.description}</p>
                    <p className="mt-3 font-mono text-xs uppercase tracking-wide">{service.tags.join(" · ")}</p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
