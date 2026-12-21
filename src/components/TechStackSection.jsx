import FigmaBoundingBox from "./FigmaBoundingBox";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { FigmaLogo, NextLogo, NodeLogo, ReactLogo, TailwindLogo, TypeScriptLogo } from "./TechLogos";
import "./TechStackSection.css";

function BentoCard({ number, category, variant = "", image, imageAlt, logos, children }) {
  const imageUrl = `${import.meta.env.BASE_URL}images/tech/${image}`;

  return (
    <FigmaBoundingBox className="stack-bento-selection">
      <article className={`stack-bento-card ${variant}`}>
        <img className="stack-bento-image" src={imageUrl} alt={imageAlt} loading="lazy" decoding="async" />
        <div className="stack-bento-card-inner">
          <div className="stack-bento-topline">
            <span className="stack-bento-category">{number} / {category}</span>
            <div className="stack-bento-logo-row">{logos}</div>
          </div>
          {children}
        </div>
      </article>
    </FigmaBoundingBox>
  );
}

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="section-shell">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Tech stack"
          title="Tools & stack"
          description="A closer look at the tools I use across design, frontend development, and full-stack work."
        />

        <div className="stack-bento-grid">
          <ScrollReveal className="stack-bento-design" delay={40}>
            <BentoCard number="01" category="Design" image="figma.png" imageAlt="Figma interface showing a component library and mobile designs" logos={<FigmaLogo />}>
              <div className="stack-bento-copy">
                <h3 className="stack-bento-title">Design</h3>
                <p className="stack-bento-tool-name">Figma & UI Design</p>
                <p className="stack-bento-description">Clean interfaces, systems, and prototypes that translate smoothly into code.</p>
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal className="stack-bento-frontend-main" delay={100}>
            <BentoCard number="02" category="Frontend" image="react.png" imageAlt="Laptop screen showing colorful source code in an editor" logos={<><ReactLogo /><TailwindLogo /></>}>
              <div className="stack-bento-copy">
                <h3 className="stack-bento-title compact">React Development</h3>
                <p className="stack-bento-description">Reusable components and responsive interfaces.</p>
                <span className="stack-bento-tool-pill">React / Tailwind CSS</span>
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal className="stack-bento-frontend-types" delay={160}>
            <BentoCard number="03" category="Frontend" image="typescript.png" imageAlt="TypeScript source code in a dark editor" logos={<TypeScriptLogo />}>
              <div className="stack-bento-copy">
                <h3 className="stack-bento-title compact">TypeScript</h3>
                <p className="stack-bento-description">Type safety for clearer, more reliable frontend code.</p>
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal className="stack-bento-fullstack" delay={220}>
            <BentoCard number="04" category="Full stack" variant="stack-bento-card-accent" image="fullstack.png" imageAlt="Laptop displaying source code beside its keyboard" logos={<><NextLogo /><NodeLogo /></>}>
              <div className="stack-bento-copy">
                <h3 className="stack-bento-title">Full stack</h3>
                <div className="stack-bento-tool-list">
                  <div><span>Next.js</span><p>Routing and rendering for modern web apps.</p></div>
                  <div><span>Node.js</span><p>APIs and app logic behind the interface.</p></div>
                </div>
              </div>
            </BentoCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
