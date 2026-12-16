import { IProjectDto } from "../types/IProjectDto";
import { ProjectCard } from "./ProjectCard";

interface ProjectListProps {
    projects: IProjectDto[];
}

export function ProjectList({ projects }: ProjectListProps) {
    return (
        <ul className="flex flex-col gap-4">
            {projects.map((project) => (
                <li key={project.id} className="reveal-on-scroll">
                    <ProjectCard project={project} />
                </li>
            ))}
        </ul>
    );
}
