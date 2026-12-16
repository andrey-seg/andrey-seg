import { SLAB_COUNT } from "./sliceLetters";

const STAGGER = 0.55;

// Size of one slab (0 to 1, passing slightly above 1) when the intro is at `progress` (0 to 1).
// The bottom slab starts first.
export function getSlabGrowth(progress: number, slab: number): number {
    const delay = (STAGGER * slab) / (SLAB_COUNT - 1);
    const local = Math.max(0, Math.min(1, (progress - delay) / (1 - STAGGER))) - 1;
    return 1 + 2.7 * local ** 3 + 1.7 * local ** 2;
}
