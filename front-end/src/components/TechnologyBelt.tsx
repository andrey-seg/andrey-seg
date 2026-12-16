import { FocusEvent, useRef } from "react";
import { useIsVisible } from "../hooks/useIsVisible";
import { ITechnologyDto } from "../types/ITechnologyDto";
import { TechBadge } from "./TechBadge";

interface TechnologyBeltProps {
    technologies: ITechnologyDto[];
    onSelect: (technology: ITechnologyDto) => void;
}

const LIST_CLASSES =
    "flex-wrap gap-3 py-4 motion-safe:min-w-screen motion-safe:flex-nowrap motion-safe:justify-around motion-safe:pr-3";

export function TechnologyBelt({ technologies, onSelect }: TechnologyBeltProps) {
    const { ref, isVisible } = useIsVisible<HTMLDivElement>();
    const buttons = useRef(new Map<string, HTMLButtonElement>());

    // The dialog gives focus back to whatever had it, so the real badge must have it, never its copy.
    function select(technology: ITechnologyDto): void {
        buttons.current.get(technology.id)?.focus({ preventScroll: true });
        onSelect(technology);
    }

    function showFocusedBadge(event: FocusEvent<HTMLButtonElement>): void {
        if (event.currentTarget.matches(":focus-visible")) {
            event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
    }

    // A scroll left behind would show an empty space at the end of each turn of the belt.
    function resetScroll(event: FocusEvent<HTMLDivElement>): void {
        if (!event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.scrollLeft = 0;
        }
    }

    function renderBadge(technology: ITechnologyDto, isCopy: boolean) {
        return (
            <li key={technology.id}>
                <button
                    type="button"
                    ref={(element) => {
                        if (!isCopy && element) {
                            buttons.current.set(technology.id, element);
                        }
                    }}
                    tabIndex={isCopy ? -1 : undefined}
                    aria-haspopup="dialog"
                    onFocus={showFocusedBadge}
                    onClick={() => select(technology)}
                    className="group flex scroll-mx-12 lg:scroll-mx-36 min-w-[118px] cursor-pointer flex-col items-center gap-3 rounded-[14px] px-3.5 pt-4 pb-3 font-mono text-[13px] whitespace-nowrap hover:text-accent2 focus-visible:-outline-offset-2"
                >
                    <span className="[transform:perspective(300px)_rotateX(17.76deg)_rotateY(-8.26deg)_rotate(5.87deg)] group-hover:[transform:perspective(300px)] group-focus-visible:[transform:perspective(300px)] motion-safe:transition-transform motion-safe:duration-350">
                        <TechBadge technologyId={technology.id} size="small" />
                    </span>
                    {technology.name}
                </button>
            </li>
        );
    }

    // With keyboard focus the belt goes back to its start (animate-none): the browser can only scroll
    // to a badge that has not been moved past the left edge by the animation.
    return (
        <div
            ref={ref}
            onBlur={resetScroll}
            className="group/belt motion-safe:-mx-6 motion-safe:overflow-hidden motion-safe:mask-x-from-90% motion-safe:mask-x-to-100% motion-safe:lg:-mx-24"
        >
            <div
                className={`motion-safe:flex motion-safe:w-max motion-safe:animate-belt motion-safe:group-hover/belt:[animation-play-state:paused] motion-safe:group-has-[:focus-visible]/belt:animate-none ${isVisible ? "" : "motion-safe:[animation-play-state:paused]"}`}
            >
                <ul className={`flex ${LIST_CLASSES}`}>
                    {technologies.map((technology) => renderBadge(technology, false))}
                </ul>
                <ul aria-hidden="true" className={`hidden motion-safe:flex ${LIST_CLASSES}`}>
                    {technologies.map((technology) => renderBadge(technology, true))}
                </ul>
            </div>
        </div>
    );
}
