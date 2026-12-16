import { useIsVisible } from "../hooks/useIsVisible";
import { useReducedMotion } from "../hooks/useReducedMotion";
import FaultyTerminal from "../vendor/react-bits/FaultyTerminal";

const MOUNT_DISTANCE = "300px";

export function FooterBackground() {
    const { ref, isVisible: isNear } = useIsVisible<HTMLDivElement>(MOUNT_DISTANCE);
    const reducedMotion = useReducedMotion();

    return (
        <div ref={ref} aria-hidden="true" className="absolute inset-0 -z-10">
            {isNear && (
                <FaultyTerminal
                    tint="#A7EF9E"
                    glyphs="blocks"
                    scale={4}
                    digitSize={1.2}
                    timeScale={0.7}
                    brightness={0.75}
                    glow={0.5}
                    persistence={0.23}
                    mouseReact={!reducedMotion}
                    mouseStrength={0.5}
                    mouseGlow={reducedMotion ? 0 : 0.6}
                    curvature={0.13}
                    vignette={0.48}
                    clickEffect="glitch"
                    flickerAmount={1.6}
                    chromaticAberration={2.2}
                    pause={reducedMotion}
                />
            )}
        </div>
    );
}
