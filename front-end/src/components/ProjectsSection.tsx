import { IProjectDto } from "../types/IProjectDto";
import { ProjectCategory } from "../types/ProjectCategory";
import { ProjectList } from "./ProjectList";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

interface ProjectsSectionProps {
    projects: IProjectDto[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
    const personal = projects.filter((project) => project.category === ProjectCategory.PERSONAL);
    const academic = projects.filter((project) => project.category === ProjectCategory.ACADEMIC);

    if (projects.length === 0) {
        return null;
    }

    return (
        <Section id="projetos" title="Projetos">
            <ProjectList projects={personal} />
            {academic.length > 0 && (
                <div className="mt-6 flex flex-col gap-6 lg:gap-8">
                    <SectionTitle>Projetos acadêmicos (IFMS)</SectionTitle>
                    <ProjectList projects={academic} />
                </div>
            )}
        </Section>
    );
}
