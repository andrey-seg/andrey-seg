import { technologyIconPaths } from "../utils/technologyIconPaths";

type TechBadgeSize = "small" | "large";

interface TechBadgeProps {
    technologyId: string;
    size: TechBadgeSize;
}

const SIZE_CLASSES: Record<TechBadgeSize, string> = {
    small: "size-[58px]",
    large: "size-[150px] lg:size-[230px]",
};

export function TechBadge({ technologyId, size }: TechBadgeProps) {
    const iconPath = technologyIconPaths[technologyId];

    if (iconPath) {
        return (
            <span
                aria-hidden="true"
                className={`flex items-center justify-center rounded-full border-3 border-[#e4ff9a] bg-radial-[circle_at_32%_25%] from-[#3a3a3a] to-[#151515] to-70% text-accent shadow-[0_0_0_2px_var(--color-bg),0_0_0_3px_var(--color-accent2),0_10px_14px_rgb(0_0_0/.6)] ${SIZE_CLASSES[size]}`}
            >
                <svg
                    viewBox="0 0 24 24"
                    className="size-[54%] fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]"
                >
                    <path d={iconPath} />
                </svg>
            </span>
        );
    }

    return (
        <span aria-hidden="true" className={`logo-edge block ${SIZE_CLASSES[size]}`}>
            <img
                src={`${import.meta.env.BASE_URL}logos/${technologyId}.svg`}
                alt=""
                draggable={false}
                className={`size-full ${technologyId === "github" ? "logo-light-outline" : ""}`}
            />
        </span>
    );
}
