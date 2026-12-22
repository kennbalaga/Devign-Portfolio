import { useCallback, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectDialog from "./ProjectDialog";
import { projects } from "../data/projects";

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <section id="projects" className="section-shell">
      <div className="section-inner">
        <SectionHeading eyebrow="Selected projects" title="Designed with clarity. Engineered to scale." firstSelectionIndex={0} description="A selection of concepts across web apps, community platforms, analytics, and brand design." />
        <div className="grid items-start gap-x-10 gap-y-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 70}>
              <ProjectCard project={project} onOpen={() => setActiveProject({ project, index })} />
            </ScrollReveal>
          ))}
        </div>
      </div>
      {activeProject && <ProjectDialog project={activeProject.project} index={activeProject.index} total={projects.length} onClose={closeProject} />}
    </section>
  );
}
