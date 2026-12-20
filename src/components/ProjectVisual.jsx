const visualStyles = {
  1: { label: "FITHUB", accent: "#b9d8ff", backdrop: "#14243d", detail: "Find your next session" },
  2: { label: "CLAZO", accent: "#a9cfff", backdrop: "#1b3153", detail: "Learn together" },
  3: { label: "WORKFORCE", accent: "#c8e0ff", backdrop: "#132b49", detail: "People, clearly" },
  4: { label: "UNMARK", accent: "#d4e7ff", backdrop: "#243953", detail: "Less, with intention" },
};

export default function ProjectVisual({ project, className = "" }) {
  const visual = visualStyles[project.id] ?? visualStyles[1];

  return (
    <div
      className={`relative isolate flex h-full w-full flex-col justify-between overflow-hidden p-6 sm:p-9 ${className}`}
      style={{ backgroundColor: visual.backdrop, color: visual.accent }}
      role="img"
      aria-label={`${project.title} concept preview`}
    >
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-current opacity-20 sm:h-80 sm:w-80" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full border-[38px] border-current opacity-10 sm:h-80 sm:w-80" aria-hidden="true" />
      <div className="flex items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.25em] sm:text-xs">
        <span>{visual.label}</span>
        <span className="rounded-full border border-current px-3 py-1 text-[9px] uppercase opacity-80">Concept preview</span>
      </div>
      <div className="relative z-10 max-w-[80%]">
        <p className="font-display text-[clamp(1.3rem,5vw,3rem)] uppercase leading-none">{visual.detail}</p>
      </div>
      <div className="relative z-10 flex gap-2" aria-hidden="true">
        <span className="h-1.5 w-16 rounded-full bg-current" />
        <span className="h-1.5 w-6 rounded-full bg-current opacity-40" />
        <span className="h-1.5 w-6 rounded-full bg-current opacity-20" />
      </div>
    </div>
  );
}
