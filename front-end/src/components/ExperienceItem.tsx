import { IExperienceDto } from "../types/IExperienceDto";
import { formatPeriod } from "../utils/formatPeriod";

interface ExperienceItemProps {
    experience: IExperienceDto;
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
    const period = formatPeriod(experience.startMonth, experience.endMonth);
    const details = [experience.company, period, experience.location].filter((detail) => detail !== null).join(" · ");

    return (
        <li className="relative flex flex-col gap-2 border-l border-line pb-9 pl-7 before:absolute before:top-1.5 before:-left-[5px] before:size-[9px] before:rounded-full before:bg-accent last:border-transparent last:pb-0">
            <h3 className="leading-[1.4] font-medium">{experience.role}</h3>
            <p className="font-mono text-xs text-accent2">{details}</p>
            {experience.highlights.map((highlight) => (
                <p key={highlight} className="max-w-3xl text-sm text-card-text">{highlight}</p>
            ))}
        </li>
    );
}
