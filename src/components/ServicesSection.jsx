"use client";

import ScrollReveal from "./ScrollReveal";
import FigmaBoundingBox from "./FigmaBoundingBox";
import {
  AppWindow,
  Zap,
  LayoutGrid,
  Box,
} from "lucide-react";

const services = [
  {
    Icon: AppWindow,
    title: "Web Design",
    description:
      "Modern, user-focused websites built with clarity, strong hierarchy, and purposeful visual direction.",
  },
  {
    Icon: Zap,
    title: "Framer Development",
    description:
      "Responsive, scalable builds in Framer with clean structure, smooth interactions, and precise execution.",
  },
  {
    Icon: LayoutGrid,
    title: "UX & Interface Systems",
    description:
      "Thoughtful design systems that ensure consistency, usability, seamless workflows, and long-term digital scalability.",
  },
  {
    Icon: Box,
    title: "Brand & Visual Direction",
    description:
      "Cohesive visual identities that align typography, color, layout systems, and structured design language.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Centered Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-zinc-950 tracking-tight pb-3 border-b border-indigo-200/70">
            What I do
          </h2>
        </div>

        {/* 2x2 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16 items-start">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={200 + index * 100}>
              <FigmaBoundingBox>
                <div className="flex flex-col items-start text-left">
                  <service.Icon
                    className="w-7 h-7 text-zinc-950 stroke-[1.75] mb-5"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg md:text-xl font-semibold text-zinc-950 tracking-tight mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[15px] md:text-base text-zinc-500 leading-relaxed max-w-md">
                    {service.description}
                  </p>
                </div>
              </FigmaBoundingBox>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
