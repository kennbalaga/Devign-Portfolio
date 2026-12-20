import ScrollReveal from "./ScrollReveal";

export default function SectionHeading({ eyebrow, title, description, as: Heading = "h2" }) {
  return (
    <ScrollReveal>
      <div className="mb-12 max-w-3xl">
        <p className="section-kicker mb-4">{eyebrow}</p>
        <Heading className="section-title">{title}</Heading>
        {description && <p className="section-copy mt-5 max-w-2xl text-sm sm:text-base">{description}</p>}
      </div>
    </ScrollReveal>
  );
}
