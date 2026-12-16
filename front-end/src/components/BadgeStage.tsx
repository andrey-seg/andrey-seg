import { PointerEvent, useState } from "react";
import { BadgeRotation, getBadgeRotation } from "../utils/getBadgeRotation";
import { TechBadge } from "./TechBadge";

interface BadgeStageProps {
    technologyId: string;
}

const FACING_FRONT: BadgeRotation = { x: 0, y: 0 };

export function BadgeStage({ technologyId }: BadgeStageProps) {
    const [rotation, setRotation] = useState(FACING_FRONT);

    function followPointer(event: PointerEvent<HTMLDivElement>): void {
        const area = event.currentTarget.getBoundingClientRect();
        setRotation(
            getBadgeRotation((event.clientX - area.left) / area.width, (event.clientY - area.top) / area.height),
        );
    }

    return (
        <div
            aria-hidden="true"
            onPointerMove={followPointer}
            onPointerDown={followPointer}
            onPointerLeave={() => setRotation(FACING_FRONT)}
            className="flex h-60 w-full items-center justify-center rounded-xl border border-line bg-bg lg:h-[340px]"
        >
            <div
                className="pointer-events-none motion-safe:transition-transform motion-safe:duration-450"
                style={{ transform: `perspective(500px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
            >
                <TechBadge technologyId={technologyId} size="large" />
            </div>
        </div>
    );
}
