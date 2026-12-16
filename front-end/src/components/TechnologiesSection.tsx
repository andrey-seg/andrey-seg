import { ISkillGroupDto } from "../types/ISkillGroupDto";
import { ITechnologyDto } from "../types/ITechnologyDto";
import { Section } from "./Section";

interface TechnologiesSectionProps {
    technologies: ITechnologyDto[];
    skillGroups: ISkillGroupDto[];
}

export function TechnologiesSection({ technologies, skillGroups }: TechnologiesSectionProps) {
    if (technologies.length === 0 && skillGroups.length === 0) {
        return null;
    }

    return (
        <Section id="tecnologias" title="Tecnologias">
            <ul className="flex flex-wrap gap-3">
                {technologies.map((technology) => (
                    <li key={technology.id} className="rounded-xs bg-surface px-4 py-3 font-mono text-[13px]">
                        {technology.name}
                    </li>
                ))}
            </ul>
            <dl className="grid gap-x-8 lg:grid-cols-2">
                {skillGroups.map((group) => (
                    <div key={group.id} className="border-t border-line py-3.5">
                        <dt className="font-mono text-xs text-accent">{group.name}</dt>
                        <dd className="mt-1 text-sm text-card-text">{group.skills.join(", ")}</dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}
