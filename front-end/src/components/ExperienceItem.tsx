import { IExperienceDto } from "../types/IExperienceDto";
import { formatPeriod } from "../utils/formatPeriod";

interface ExperienceItemProps {
    experience: IExperienceDto;
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
    const period = formatPeriod(experience.startMonth, experience.endMonth);
    const details = [experience.company, period, experience.location].filter((detail) => detail !== null).join(" · ");

    return (
        <li className="reveal-on-scroll relative flex flex-col gap-2 pb-9 pl-7 before:absolute before:top-1.5 before:-left-1 before:z-1 before:size-[9px] before:rounded-full before:bg-accent after:grow-on-scroll after:absolute after:inset-y-0 after:left-0 after:w-px after:origin-top after:bg-line last:pb-0 last:after:hidden">
            <h3 className="leading-[1.4] font-medium">{experience.role}</h3>
            <p className="font-mono text-xs text-accent2">{details}</p>
            {experience.highlights.map((highlight) => (
                <p key={highlight} className="max-w-3xl text-sm text-card-text">{highlight}</p>
            ))}
        </li>
    );
}
