import { IExperienceDto } from "../types/IExperienceDto";
import { ExperienceItem } from "./ExperienceItem";
import { Section } from "./Section";

interface ExperienceSectionProps {
    experiences: IExperienceDto[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
    if (experiences.length === 0) {
        return null;
    }

    return (
        <Section id="experiencia" title="Experiência">
            <ol>
                {experiences.map((experience) => (
                    <ExperienceItem key={experience.id} experience={experience} />
                ))}
            </ol>
        </Section>
    );
}
