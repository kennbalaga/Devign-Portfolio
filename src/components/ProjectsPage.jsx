"use client";

import { useCallback, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectDialog from "./ProjectDialog";
import PageLayout from "./PageLayout";
import { projects } from "../data/projects";

export default function ProjectsPage(props) {
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <PageLayout
      {...props}
      page="Projects"
      eyebrow="Portfolio / Work"
      title="Selected work"
      description={`${projects.length} selected concepts, from fitness booking to workforce analytics. Open an overview to learn more about each project.`}
    >
      <section className="section-shell pt-0">
        <div className="section-inner">
          <div className="grid items-start gap-x-10 gap-y-14 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} onOpen={() => setActiveProject({ project, index })} />
            ))}
          </div>
        </div>
      </section>
      {activeProject && (
        <ProjectDialog
          project={activeProject.project}
          index={activeProject.index}
          total={projects.length}
          onClose={closeProject}
        />
      )}
    </PageLayout>
  );
}
