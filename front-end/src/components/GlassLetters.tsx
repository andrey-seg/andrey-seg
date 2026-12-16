import { useGlassLetters } from "../hooks/useGlassLetters";

export function GlassLetters() {
    const { containerRef, supported } = useGlassLetters();

    if (!supported) {
        return (
            <span aria-hidden="true" className="font-display text-[120px] leading-none font-bold text-accent">
                AY
            </span>
        );
    }

    return <div ref={containerRef} aria-hidden="true" className="aspect-4/3 w-[min(560px,92vw)]" />;
}
