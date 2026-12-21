export default function ProjectVisual({ project, className = "" }) {
  return (
    <div className={`h-full w-full overflow-hidden bg-[#e7e9ef] ${className}`}>
      <img
        src={`${import.meta.env.BASE_URL}images/projects/${project.image}`}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className={`block h-full w-full ${project.id === 2 ? "object-contain" : "object-cover object-center"}`}
      />
    </div>
  );
}
