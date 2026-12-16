import { ISoftSkillDto } from "../types/ISoftSkillDto";

interface SoftSkillCardProps {
    softSkill: ISoftSkillDto;
}

const CARD_CLASSES =
    "h-full rounded-xs border border-line border-t-accent bg-surface transition-[border-color,transform,box-shadow] duration-350 hover:border-accent hover:shadow-[0_18px_32px_rgb(0_0_0/.55),inset_0_1px_0_rgb(255_255_255/.12)] motion-safe:hover:[transform:perspective(800px)_rotateX(4deg)_rotateY(-6deg)_scale(1.04)]";
const CONTENT_CLASSES = "flex min-h-[170px] flex-col gap-2.5 px-5 py-6 lg:px-6 lg:py-7";

export function SoftSkillCard({ softSkill }: SoftSkillCardProps) {
    const title = <h3 className="text-lg leading-[1.4] font-medium">{softSkill.title}</h3>;
    const summary = <p className="text-sm text-card-text">{softSkill.summary}</p>;

    if (softSkill.details === null) {
        return (
            <div className={`${CARD_CLASSES} ${CONTENT_CLASSES}`}>
                {title}
                {summary}
            </div>
        );
    }

    return (
        <details className={`group ${CARD_CLASSES} open:border-accent`}>
            <summary
                className={`relative cursor-pointer list-none pr-12 after:absolute after:top-5 after:right-5 after:font-mono after:text-accent after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden ${CONTENT_CLASSES}`}
            >
                {title}
                {summary}
            </summary>
            <p className="px-5 pb-7 text-sm text-card-text lg:px-6">{softSkill.details}</p>
        </details>
    );
}
