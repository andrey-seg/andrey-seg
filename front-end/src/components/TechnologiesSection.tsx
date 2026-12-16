import { useState } from "react";
import { ISkillGroupDto } from "../types/ISkillGroupDto";
import { ITechnologyDto } from "../types/ITechnologyDto";
import { Section } from "./Section";
import { TechnologyBelt } from "./TechnologyBelt";
import { TechnologyDialog } from "./TechnologyDialog";

interface TechnologiesSectionProps {
    technologies: ITechnologyDto[];
    skillGroups: ISkillGroupDto[];
}

export function TechnologiesSection({ technologies, skillGroups }: TechnologiesSectionProps) {
    const [selected, setSelected] = useState<ITechnologyDto | null>(null);

    if (technologies.length === 0 && skillGroups.length === 0) {
        return null;
    }

    return (
        <Section id="tecnologias" title="Tecnologias">
            <TechnologyBelt technologies={technologies} onSelect={setSelected} />
            <dl className="grid gap-x-8 lg:grid-cols-2">
                {skillGroups.map((group) => (
                    <div key={group.id} className="border-t border-line py-3.5">
                        <dt className="font-mono text-xs text-accent">{group.name}</dt>
                        <dd className="mt-1 text-sm text-card-text">{group.skills.join(", ")}</dd>
                    </div>
                ))}
            </dl>
            {selected && <TechnologyDialog technology={selected} onClose={() => setSelected(null)} />}
        </Section>
    );
}
