import { ArrowUpRight } from "lucide-react";
import { contactEmail } from "../config";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import CardSelectionFrame from "./CardSelectionFrame";
import "./ServicesSection.css";

const services = [
  {
    number: "01",
    category: "Brand direction",
    title: "Brand identity design",
    description: "Visual identities with a clear voice across every touchpoint.",
    hoverDescription: "A distinct look that people can recognize and remember.",
    tone: "identity",
    shape: "M160 38 C178 38 181 75 194 84 C207 93 243 68 256 83 C269 98 239 125 244 140 C249 155 285 160 283 179 C281 198 245 194 232 206 C219 218 226 251 207 257 C188 263 173 231 158 229 C142 227 123 258 106 248 C89 238 105 207 93 195 C81 183 49 192 44 173 C39 154 75 143 77 128 C79 112 50 89 62 74 C74 59 102 80 117 75 C132 70 140 38 160 38 Z",
  },
  {
    number: "02",
    category: "Interface systems",
    title: "UI/UX design",
    description: "Useful interfaces and systems shaped around real people.",
    hoverDescription: "From the first flow to a polished, intuitive product.",
    tone: "interface",
    shape: "M160 39c30-7 39 31 59 37 20 6 50-12 62 12 12 23-21 43-20 64 1 21 34 45 17 61-17 16-44-11-65-7-21 4-29 44-52 45-23 1-33-37-53-45-20-8-51 12-64-9-13-21 18-44 20-64 2-20-29-42-13-58 16-16 43 9 64 2 21-7 23-40 45-45Z",
  },
  {
    number: "03",
    category: "Engineering",
    title: "Front-end development",
    description: "Responsive interfaces built with reusable, careful code.",
    hoverDescription: "The design comes to life on every screen and device.",
    tone: "development",
    shape: "M158 36c29-2 42 35 61 45 19 10 53-2 62 25 9 27-29 43-37 63-8 20 10 55-17 68-27 13-47-21-70-22-23-1-43 30-67 18-24-12-10-46-19-67-9-21-45-36-40-63 5-27 44-26 62-37 18-11 13-49 40-51Z",
  },
];

function ServiceArtwork({ service }) {
  return (
    <svg className="service-card-artwork" viewBox="0 0 320 280" fill="none" aria-hidden="true">
      <path className="service-card-shape" d={service.shape} fill="var(--card-art)" />
      <circle className="service-card-ring" cx="211" cy="100" r="38" stroke="var(--card-ring)" strokeWidth="12" />
      <circle className="service-card-dot" cx="97" cy="205" r="12" fill="var(--card-dot)" />
      <rect className="service-card-small-frame" x="243" y="210" width="32" height="32" rx="3" stroke="var(--card-frame)" strokeWidth="3" transform="rotate(-11 243 210)" />
    </svg>
  );
}

export default function ServicesSection({ showHeading = true }) {
  return (
    <section id="services" className={`section-shell ${showHeading ? "" : "pt-0"}`}>
      <div className="section-inner">
        {showHeading && (
          <SectionHeading
            eyebrow="What I do"
            title="Crafted interfaces. Built for impact."
            firstSelectionIndex={0}
            description="Identity, interfaces, and code brought together with purpose."
          />
        )}
        <div className={`services-grid ${showHeading ? "services-grid--with-heading" : ""}`}>
          {services.map((service, index) => (
            <ScrollReveal key={service.number} delay={index * 80} className="service-card-reveal">
              <article className={`service-card service-card--${service.tone}`}>
                <div className="service-card-topline">
                  <span>{service.number} / {service.category}</span>
                  <span className="service-card-status" aria-hidden="true" />
                </div>
                <div className="service-card-art">
                  <ServiceArtwork service={service} />
                </div>
                <div className="service-card-bottom">
                  <h3>{service.title}</h3>
                  <div className="service-card-copy">
                    <p>{service.description}</p>
                    <p className="service-card-copy-hover" aria-hidden="true">{service.hoverDescription}</p>
                  </div>
                  <a
                    className="service-card-cta"
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Project inquiry: ${service.title}`)}`}
                    aria-label={`Start a project for ${service.title}`}
                  >
                    Start a project
                    <span><ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" /></span>
                  </a>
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
