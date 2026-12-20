import { PenTool, Code2, Wind, FileCode2, Globe, Server } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const tools = [
  { name: "Figma & UI Design", description: "Designing clean interfaces, systems, and prototypes that translate smoothly into code.", Icon: PenTool },
  { name: "React Development", description: "Building component-driven interfaces with reusable, maintainable UI patterns.", Icon: Code2 },
  { name: "Tailwind CSS", description: "Crafting responsive layouts quickly with consistent, utility-first styling.", Icon: Wind },
  { name: "TypeScript", description: "Adding type safety for clearer, more reliable frontend and product code.", Icon: FileCode2 },
  { name: "Next.js", description: "Creating fast, production-ready web apps with modern routing and rendering.", Icon: Globe },
  { name: "Node.js", description: "Powering APIs and app logic behind polished, dependable user experiences.", Icon: Server },
];

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="section-shell">
      <div className="section-inner">
        <SectionHeading eyebrow="Tech stack" title="Tools & stack" description="The tools I use to shape, build, and refine digital experiences." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ name, description, Icon }, index) => (
            <ScrollReveal key={name} delay={index * 60}>
              <article className="surface-card flex h-full min-h-56 flex-col p-7">
                <div className="flex items-start justify-between">
                  <Icon className="h-7 w-7 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-mono text-xs text-[var(--muted)]">{String(index + 1).padStart(2, "0")} / 06</span>
                </div>
                <div className="mt-auto pt-10">
                  <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
                  <p className="section-copy mt-3 text-sm">{description}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
