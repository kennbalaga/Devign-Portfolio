import { ArrowUpRight } from "lucide-react";
import FigmaBoundingBox from "./FigmaBoundingBox";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="group min-w-0">
      <p className="mb-3 font-mono text-xs text-[var(--muted)]">{project.frameLabel}</p>
      <FigmaBoundingBox className="w-full">
        <button type="button" onClick={onOpen} aria-label={`Open ${project.title} project overview`} aria-haspopup="dialog" className="block w-full overflow-hidden rounded-2xl text-left">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <ProjectVisual project={project} className="transition-transform duration-500 group-hover:scale-[1.025]" />
          </div>
        </button>
      </FigmaBoundingBox>
      <div className="mt-5">
        <p className="font-mono text-xs text-[var(--muted)]">{project.metadata}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">{project.title}</h3>
        <p className="section-copy mt-2 max-w-xl text-sm sm:text-base">{project.description}</p>
        <button type="button" onClick={onOpen} className="mt-4 inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] transition-opacity hover:opacity-70" aria-label={`Open ${project.title} project overview`}>
          Open overview <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
