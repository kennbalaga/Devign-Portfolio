"use client";

import ScrollReveal from "./ScrollReveal";
import FigmaBoundingBox from "./FigmaBoundingBox";

const testimonials = [
  {
    id: 1,
    quote: "HERE'S WHAT MY CLIENTS HAVE SHARED ABOUT THEIR EXPERIENCES WORKING WITH ME. THEIR TRUST AND SATISFACTION MOTIVATE ME TO CONTINUE DELIVERING.",
    author: "JOHN DAVID",
    role: "MARKETING DIRECTOR",
  },
  {
    id: 2,
    quote: "HERE'S WHAT MY CLIENTS HAVE SHARED ABOUT THEIR EXPERIENCES WORKING WITH ME. THEIR TRUST AND SATISFACTION MOTIVATE ME TO CONTINUE DELIVERING.",
    author: "SARAH WILSON",
    role: "CREATIVE LEAD",
  },
];

const StarIcon = ({ className = "" }) => (
  <svg
    className={`w-5 h-5 stroke-[2] text-emerald-500 ${className}`}
    fill="currentColor"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
    />
  </svg>
);

function TestimonialCard({ testimonial }) {
  return (
    <FigmaBoundingBox>
      <article className="bg-zinc-100 border border-zinc-200/80 rounded-2xl p-8 md:p-10 flex flex-col justify-between h-full dark:bg-zinc-800 dark:border-zinc-700">
      {/* Star Rating Row */}
      <div className="flex items-center gap-2 mb-6" aria-label="5 star rating">
        <StarIcon />
        <StarIcon />
        <StarIcon />
        <StarIcon />
        <StarIcon />
      </div>

      {/* Quote Text */}
      <p className="font-body text-sm md:text-base leading-relaxed uppercase text-zinc-600 mb-8 dark:text-zinc-300">
        {testimonial.quote}
      </p>

      {/* Author Footer */}
      <div className="flex items-center gap-4 mt-auto">
        <div className="w-10 h-10 rounded-full bg-zinc-200 shrink-0 flex items-center justify-center" aria-hidden="true">
          <span className="font-display text-xs text-zinc-500">
            {testimonial.author.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <p className="font-display text-sm md:text-base tracking-wide text-zinc-950 dark:text-zinc-100">
            {testimonial.author}
          </p>
          <p className="font-body text-xs md:text-sm uppercase tracking-wider text-zinc-500 mt-0.5 dark:text-zinc-400">
            {testimonial.role}
          </p>
        </div>
      </div>
      </article>
    </FigmaBoundingBox>
  );
}

function StatsCard() {
  return (
    <article className="bg-zinc-950 text-white rounded-2xl p-8 md:p-10 flex flex-col justify-between h-full min-h-[280px] dark:bg-zinc-800">
      {/* Top Label */}
      <div className="font-body text-sm md:text-base uppercase tracking-wider text-zinc-300 leading-snug dark:text-zinc-400">
        <p>I'VE WORKED WITH</p>
        <p className="font-display font-bold text-lg md:text-xl text-white mt-1">50+ HAPPY CLIENTS</p>
      </div>

      {/* Bottom Stat Block */}
      <div className="mt-auto pt-12">
        <div className="font-display text-5xl md:text-6xl tracking-tight text-white mb-2">
          98%
        </div>
        <p className="font-body text-sm md:text-base uppercase tracking-wider text-zinc-300 dark:text-zinc-400">
          SATISFACTION RATE
        </p>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-16 md:py-20 px-10 md:px-20">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="text-right mb-12">
          <ScrollReveal delay={200}>
            <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-3">
              TESTIMONIALS
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-zinc-950 mb-4 dark:text-zinc-100">
              WHAT MY CLIENTS SAY
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <p className="font-body text-sm md:text-base leading-relaxed tracking-wide uppercase max-w-md text-zinc-500">
              HERE'S WHAT MY CLIENTS HAVE SHARED ABOUT THEIR EXPERIENCES WORKING WITH ME. THEIR TRUST AND SATISFACTION MOTIVATE ME TO CONTINUE DELIVERING WORK THAT MAKES AN IMPACT.
            </p>
          </ScrollReveal>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Top-Right: Testimonial Card 1 */}
          <ScrollReveal delay={500}>
            <TestimonialCard testimonial={testimonials[0]} />
          </ScrollReveal>

          {/* Bottom-Left: Testimonial Card 2 */}
          <ScrollReveal delay={600}>
            <TestimonialCard testimonial={testimonials[1]} />
          </ScrollReveal>

          {/* Bottom-Right: Dark Stats Card */}
          <ScrollReveal delay={700}>
            <StatsCard />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}




