import { ISoftSkillDto } from "../types/ISoftSkillDto";
import { Section } from "./Section";
import { SoftSkillCard } from "./SoftSkillCard";

interface SoftSkillsSectionProps {
    softSkills: ISoftSkillDto[];
    nextGoals: string;
}

export function SoftSkillsSection({ softSkills, nextGoals }: SoftSkillsSectionProps) {
    return (
        <Section id="soft-skills" title="Soft skills">
            <ul className="grid gap-5 lg:grid-cols-3">
                {softSkills.map((softSkill) => (
                    <li key={softSkill.id}>
                        <SoftSkillCard softSkill={softSkill} />
                    </li>
                ))}
            </ul>
            <div className="mt-3 border border-line bg-linear-135 from-accent/7 to-accent2/7 px-5 py-4.5">
                <h3 className="font-mono text-xs font-bold text-accent">Próximos objetivos</h3>
                <p className="text-sm text-card-text">{nextGoals}</p>
            </div>
        </Section>
    );
}
