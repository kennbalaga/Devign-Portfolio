"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    id: 1,
    index: "01",
    title: "Web Design",
    description: "We design intuitive, conversion-focused interfaces that balance aesthetics with usability—crafting digital experiences users love to navigate.",
    image: "https://picsum.photos/seed/webdesign/800/1200.jpg",
    objectPosition: "center 40%",
  },
  {
    id: 2,
    index: "02",
    title: "Web Development",
    description: "We build fast, scalable, and maintainable web applications using modern frameworks—optimized for performance, SEO, and future growth.",
    image: "https://picsum.photos/seed/webdev/800/1200.jpg",
    objectPosition: "center 30%",
  },
  {
    id: 3,
    index: "03",
    title: "Graphic Design",
    description: "We create compelling visual assets—from marketing collateral to motion graphics—that elevate your brand presence across every touchpoint.",
    image: "https://picsum.photos/seed/graphicdesign/800/1200.jpg",
    objectPosition: "center 60%",
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="services" className="w-full py-12 md:py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header - Full Width, Centered */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <ScrollReveal delay={200}>
            <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-4">
              WHAT I DO
            </p>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-zinc-950">
              SERVICES
            </h2>
          </ScrollReveal>
        </div>

        {/* Master Grid Container - constrained to match Project Showcase card boundaries (1128px) */}
        <div className="max-w-[1128px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: Vertical Sliding Gallery (Carousel) - Fixed viewport, slides to active image */}
          <div className="relative overflow-hidden w-full h-[400px]">
            {/* All images stacked in a tall column - slides vertically as a unit */}
            <div
              className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] will-change-transform h-full"
              style={{ transform: `translateY(-${activeIndex * (100/3)}%)`, height: '300%' }}
            >
              {services.map((service) => (
                <div key={service.id} className="relative w-full h-[33.333%] flex-shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: service.objectPosition || "center 75%" }}
                    onError={(e) => { e.target.src = "https://picsum.photos/800/1200.jpg?blur=2"; }}
                  />
                </div>
              ))}
            </div>
            {/* Gradient overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          </div>

          {/* Right Column: Accordion List - natural flow, items push down when expanded */}
          <div className="flex flex-col gap-0 border-y border-zinc-200 py-2">
            {services.map((service, index) => (
              <ScrollReveal key={service.id} delay={600 + index * 100}>
                <ServiceRow
                  service={service}
                  isActive={activeIndex === index}
                  onMouseEnter={() => setActiveIndex(index)}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}

function ServiceRow({ service, isActive, onMouseEnter }) {
  return (
    <div
      className="relative flex justify-between items-start py-6 transition-all duration-300 border-b border-zinc-200 last:border-b-0"
      onMouseEnter={onMouseEnter}
    >
      {/* Left: Index + Title + Description */}
      <div className="flex flex-col gap-1 flex-1 min-w-0 pr-4">
        <span
          className={`text-sm font-medium tracking-widest uppercase transition-all duration-300 ${
            isActive ? "text-black opacity-100" : "text-zinc-400 opacity-60 hover:opacity-100"
          }`}
        >
          {service.index}.
        </span>
        <h3
          className={`font-display text-3xl md:text-4xl tracking-tight leading-[0.95] transition-colors duration-300 ${
            isActive ? "text-black" : "text-zinc-400"
          }`}
        >
          {service.title}
        </h3>

        {/* Description - CSS Grid accordion animation */}
        <div className={`grid grid-rows-[0fr] transition-all duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] ${
          isActive ? "grid-rows-[1fr] mt-3" : ""
        }`}>
          <div className="overflow-hidden">
            <p className="text-sm text-zinc-600 leading-relaxed max-w-md">
              {service.description}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Action Button - Diagonal arrow up-right, no box */}
      <div className="flex-shrink-0 mt-1">
        <span
          className={`transition-all duration-300 ${
            isActive ? "text-black opacity-100" : "text-zinc-400 opacity-60 hover:opacity-100"
          }`}
          aria-label={`Learn more about ${service.title}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l14-14m0 0h-6m6 0v6" />
          </svg>
        </span>
      </div>
    </div>
  );
}