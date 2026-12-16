import { IProjectDto } from "../types/IProjectDto";
import { ProjectLink } from "./ProjectLink";

interface ProjectCardProps {
    project: IProjectDto;
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="flex flex-col gap-2 rounded-xs border border-l-3 border-line bg-surface px-6 py-5.5 transition-[border-color,translate] duration-300 hover:border-accent motion-safe:hover:translate-x-1">
            <p className="font-mono text-[11px] text-accent">{project.stack.join(" · ")}</p>
            <h3 className="leading-[1.4] font-medium">{project.title}</h3>
            {project.highlights.map((highlight) => (
                <p key={highlight} className="max-w-3xl text-sm text-card-text">{highlight}</p>
            ))}
            {project.liveUrl !== null && <ProjectLink label="Em produção" url={project.liveUrl} />}
            {project.repositoryUrl !== null && <ProjectLink label="Repositório" url={project.repositoryUrl} />}
        </article>
    );
}
