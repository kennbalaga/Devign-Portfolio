import CardSelectionFrame from "./CardSelectionFrame";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import StackToolIcon from "./StackToolIcon";
import "./TechStackSection.css";

const groups = [
  {
    title: "Frontend",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "JavaScript"],
  },
  {
    title: "Backend & databases",
    tools: ["Node.js", "Python", "PostgreSQL", "MongoDB", "GraphQL", "Supabase"],
  },
  {
    title: "Tools & design",
    tools: ["Figma", "Git", "VS Code", "Docker", "Framer Motion", "Vercel"],
  },
];

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="section-shell">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Tech stack"
          title="Tools & stack"
          description="A closer look at the tools I use across design, frontend development, and full-stack work."
        />

        <div className="tech-stack-groups">
          {groups.map((group, index) => (
            <ScrollReveal key={group.title} className="tech-stack-group" delay={index * 90}>
              <h3>{group.title}</h3>
              <div className="tech-stack-tools-wrap">
                <ul className="tech-stack-tools">
                  {group.tools.map((tool) => (
                    <li className="tech-stack-tool" key={tool}>
                      <StackToolIcon name={tool} />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
                <CardSelectionFrame />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
