import { ProjectCard } from "@/components/main/project-card";
import type { CaseStudy } from "@/types/case-study.type";

export function ProjectGallery({
  projects,
}: {
  projects: readonly CaseStudy[];
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </ul>
  );
}
