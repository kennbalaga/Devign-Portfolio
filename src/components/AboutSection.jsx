"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import FigmaBoundingBox from "./FigmaBoundingBox";

export default function AboutSection() {
  const [isHoveringStory, setIsHoveringStory] = useState(false);

  return (
    <section id="about" className="w-full py-12 md:py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Content constrained to Project Showcase card boundaries (1128px) */}
        <div className="max-w-[1128px] mx-auto">
          {/* Section Header - Label + Section Heading on right */}
          <ScrollReveal delay={200}>
            <div className="justify-end mb-8">
              <div className="text-right">
                <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-2">
                  ABOUT
                </p>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-zinc-950">
                  ABOUT ME
                </h2>
              </div>
            </div>
          </ScrollReveal>

          {/* Main Content Grid - 2 columns */}
          <ScrollReveal delay={600}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Profile Image */}
              <div className="lg:col-span-5">
                {/* Availability Badge - centered above image */}
                <div className="flex items-center justify-center gap-3 mb-6">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="text-xs md:text-sm font-medium tracking-wider uppercase text-zinc-950">
                    AVAILABLE FOR WORK
                  </span>
                </div>
                <FigmaBoundingBox>
                  <div className="w-full aspect-square max-w-[420px] rounded-2xl bg-zinc-100 border border-zinc-200/80 overflow-hidden">
                    <img
                      src="https://picsum.photos/seed/about-portrait/600/600.jpg"
                      alt="Kenn Balaga portrait"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "https://picsum.photos/600/600.jpg?blur=2";
                      }}
                    />
                  </div>
                </FigmaBoundingBox>
              </div>

              {/* Right Column: Bio & CTA */}
              <div className="lg:col-span-7 flex flex-col items-end text-right">
                <div className="font-body text-sm md:text-base leading-relaxed tracking-wide text-zinc-600 max-w-xl space-y-6 mb-12">
                  <p>
                    HI, I'M KENN BALAGA. A MULTIDISCIPLINARY DESIGNER FOCUSED ON CREATING DIGITAL EXPERIENCES THAT BALANCE AESTHETICS WITH PURPOSE. MY WORK COMBINES STRATEGIC THINKING, VISUAL CLARITY, AND CAREFUL ATTENTION TO DETAIL TO HELP BRANDS COMMUNICATE WITH CONFIDENCE.
                  </p>
                  <p>
                    FROM VISUAL IDENTITIES TO FULL DIGITAL EXPERIENCES, I AIM TO CREATE WORK THAT FEELS SIMPLE, REFINED, AND BUILT TO LAST.
                  </p>
                </div>

                {/* CTA Button: MY STORY - solid black pill button */}
                <button
                  className={`relative rounded-full px-8 py-3 font-display text-xl tracking-wider transition-all duration-300 overflow-hidden ${
                    isHoveringStory ? "bg-zinc-800 text-white" : "bg-black text-white hover:bg-zinc-800"
                  }`}
                  onMouseEnter={() => setIsHoveringStory(true)}
                  onMouseLeave={() => setIsHoveringStory(false)}
                >
                  <span className="relative z-10">MY STORY</span>
                  <div
                    className={`absolute inset-0 bg-zinc-800 scale-x-0 origin-right transition-transform duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] ${
                      isHoveringStory ? "scale-x-100 origin-left" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact & Socials Bar - 2 column layout matching grid above */}
          <ScrollReveal delay={1000}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-zinc-200">
              {/* Left Column: Contact Details - below image */}
              <div className="lg:col-span-5">
                <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
                  {/* Call Block */}
                  <div>
                    <span className="font-body text-xs font-bold tracking-wider uppercase text-zinc-500 mb-1 block">
                      CALL TODAY :
                    </span>
                    <a
                      href="tel:09972504710"
                      className="font-body text-sm md:text-base text-zinc-600 hover:text-black transition-colors"
                    >
                      09972504710
                    </a>
                  </div>

                  {/* Email Block */}
                  <div>
                    <span className="font-body text-xs font-bold tracking-wider uppercase text-zinc-500 mb-1 block">
                      EMAIL :
                    </span>
                    <a
                      href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL ?? "kennbalaga@gmail.com"}`}
                      className="font-body text-sm md:text-base text-zinc-600 hover:text-black transition-colors"
                    >
                      kennbalaga@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Social Icons - right side */}
              <div className="lg:col-span-7 flex items-end justify-end">
                <div className="flex items-center gap-4">
                  {/* Facebook */}
                  <a
                    href="#"
                    className="relative w-10 h-10 rounded-lg border border-zinc-200/80 flex items-center justify-center transition-all duration-300 hover:border-zinc-300 hover:bg-zinc-100 hover:scale-105 group"
                    aria-label="Facebook"
                  >
                    <svg
                      className="w-5 h-5 text-zinc-400 group-hover:text-black transition-colors"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="#"
                    className="relative w-10 h-10 rounded-lg border border-zinc-200/80 flex items-center justify-center transition-all duration-300 hover:border-zinc-300 hover:bg-zinc-100 hover:scale-105 group"
                    aria-label="LinkedIn"
                  >
                    <svg
                      className="w-5 h-5 text-zinc-400 group-hover:text-black transition-colors"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>

                  {/* Telegram / Paper Plane */}
                  <a
                    href="#"
                    className="relative w-10 h-10 rounded-full border border-zinc-200/80 flex items-center justify-center transition-all duration-300 hover:border-zinc-300 hover:bg-zinc-100 hover:scale-105 group"
                    aria-label="Telegram"
                  >
                    <svg
                      className="w-5 h-5 text-zinc-400 group-hover:text-black transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}