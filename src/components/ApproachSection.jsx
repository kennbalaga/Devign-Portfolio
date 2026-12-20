import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const steps = [
  { number: "01", title: "Understand", description: "Start with the goals, the audience, and the problem worth solving." },
  { number: "02", title: "Design", description: "Explore clear visual directions and test how the interface feels to use." },
  { number: "03", title: "Build", description: "Turn the chosen direction into responsive, considered code." },
];

export default function ApproachSection() {
  return (
    <section id="approach" className="section-shell">
      <div className="section-inner">
        <SectionHeading eyebrow="Approach" title="From idea to interface" />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 80}>
              <article className="section-rule h-full border-t pt-5">
                <span className="font-mono text-xs text-[var(--accent)]">{step.number} / 03</span>
                <h3 className="mt-7 font-display text-3xl uppercase text-[var(--foreground)]">{step.title}</h3>
                <p className="section-copy mt-3 max-w-sm text-sm">{step.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
