import { useEffect, useRef, useState } from "react";
import { createGlassRenderer } from "../utils/createGlassRenderer";
import { getSlabGrowth } from "../utils/getSlabGrowth";
import { SLAB_COUNT } from "../utils/sliceLetters";

const INTRO_DURATION = 1600;
const MAX_SAMPLES = 32;
const MAX_WIDTH = 720;
const MAX_PIXEL_RATIO = 1.5;

export function useGlassLetters() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [supported, setSupported] = useState(true);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return;
        }

        // The canvas is created here because a released WebGL context cannot be used again,
        // and React runs this effect twice in development.
        const canvas = document.createElement("canvas");
        const pixelRatio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
        canvas.width = Math.round(Math.min(MAX_WIDTH, container.clientWidth * pixelRatio));
        canvas.height = Math.round(canvas.width * 0.75);
        canvas.className = "size-full";

        const renderer = createGlassRenderer(canvas);
        if (!renderer) {
            setSupported(false);
            return;
        }
        container.append(canvas);

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const growth = new Float32Array(SLAB_COUNT);
        let start: number | null = null;
        let samples = 0;
        let frame = 0;

        function animate(now: number): void {
            start ??= now;
            const progress = reducedMotion ? 1 : Math.min(1, (now - start) / INTRO_DURATION);

            // While the slabs move each frame stands alone; once still, the frames add up into a smooth image.
            samples = progress < 1 ? 1 : samples + 1;
            for (let slab = 0; slab < SLAB_COUNT; slab++) {
                growth[slab] = getSlabGrowth(progress, slab);
            }
            renderer?.draw(growth, samples);

            if (samples < MAX_SAMPLES) {
                frame = requestAnimationFrame(animate);
            }
        }
        frame = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(frame);
            renderer.dispose();
            canvas.remove();
        };
    }, []);

    return { containerRef, supported };
}
