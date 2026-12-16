import { describe, expect, it } from "vitest";
import { getSlabGrowth } from "../../utils/getSlabGrowth";
import { SLAB_COUNT } from "../../utils/sliceLetters";

describe("getSlabGrowth", () => {
    it("starts every slab at zero and ends at full size", () => {
        for (let slab = 0; slab < SLAB_COUNT; slab++) {
            expect(getSlabGrowth(0, slab)).toBeCloseTo(0);
            expect(getSlabGrowth(1, slab)).toBeCloseTo(1);
        }
    });

    it("grows the bottom slab before the top one", () => {
        expect(getSlabGrowth(0.4, 0)).toBeGreaterThan(getSlabGrowth(0.4, SLAB_COUNT - 1));
    });
});
