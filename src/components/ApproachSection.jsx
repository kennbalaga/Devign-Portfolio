import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import CardSelectionFrame from "./CardSelectionFrame";
import "./ApproachSection.css";

const steps = [
  { number: "01", phase: "Discover", title: "Understand", description: "Start with the goals, the audience, and the problem worth solving.", outcome: "A clear direction", tone: "understand" },
  { number: "02", phase: "Explore", title: "Design", description: "Explore clear visual directions and test how the interface feels to use.", outcome: "A considered experience", tone: "design" },
  { number: "03", phase: "Create", title: "Build", description: "Turn the chosen direction into responsive, considered code.", outcome: "A working product", tone: "build" },
];

function ApproachArtwork({ tone }) {
  return (
    <svg className="approach-artwork" viewBox="0 0 320 280" fill="none" aria-hidden="true">
      {tone === "understand" && (
        <g className="approach-art-main">
          <circle cx="160" cy="140" r="91" fill="var(--approach-art)" />
          <circle cx="160" cy="140" r="59" stroke="var(--approach-contrast)" strokeWidth="12" />
          <circle cx="160" cy="140" r="20" fill="var(--approach-contrast)" />
          <circle cx="92" cy="83" r="12" fill="var(--approach-detail)" />
          <circle cx="244" cy="180" r="10" fill="var(--approach-detail)" />
          <path d="m76 208 26-27m132-96 24-25" stroke="var(--approach-detail)" strokeWidth="9" strokeLinecap="round" />
        </g>
      )}
      {tone === "design" && (
        <g className="approach-art-main">
          <rect x="60" y="47" width="200" height="186" rx="21" fill="var(--approach-art)" transform="rotate(-7 160 140)" />
          <rect x="81" y="74" width="158" height="31" rx="7" fill="var(--approach-contrast)" transform="rotate(-7 160 140)" />
          <rect x="83" y="123" width="67" height="68" rx="8" fill="var(--approach-detail)" transform="rotate(-7 160 140)" />
          <path d="m177 130 45-6m-43 24 34-5m-32 25 42-5" stroke="var(--approach-contrast)" strokeWidth="8" strokeLinecap="round" />
          <circle cx="223" cy="201" r="19" fill="var(--approach-contrast)" />
        </g>
      )}
      {tone === "build" && (
        <g className="approach-art-main">
          <rect x="49" y="58" width="222" height="164" rx="19" fill="var(--approach-art)" transform="rotate(6 160 140)" />
          <path d="m111 121-27 25 27 24m98-49 27 25-27 24m-29-64-35 80" stroke="var(--approach-contrast)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="88" cy="76" r="9" fill="var(--approach-detail)" />
          <circle cx="114" cy="79" r="9" fill="var(--approach-detail)" />
          <circle cx="140" cy="82" r="9" fill="var(--approach-detail)" />
        </g>
      )}
    </svg>
  );
}

export default function ApproachSection() {
  return (
    <section id="approach" className="section-shell">
      <div className="section-inner">
        <SectionHeading eyebrow="Approach" title="From idea to interface" description="A simple process that keeps the purpose clear from first conversation to final detail." />
        <div className="approach-grid">
          {steps.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 80} className="approach-card-reveal">
              <article className={`approach-card approach-card--${step.tone}`}>
                <div className="approach-card-topline">
                  <span>{step.number} / {step.phase}</span>
                  <span className="approach-card-status" aria-hidden="true" />
                </div>
                <div className="approach-card-art"><ApproachArtwork tone={step.tone} /></div>
                <div className="approach-card-bottom">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <div className="approach-card-outcome">
                    <span>{step.outcome}</span>
                    <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                </div>
              </article>
              <CardSelectionFrame />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
