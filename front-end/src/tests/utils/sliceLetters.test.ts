import { describe, expect, it } from "vitest";
import { DISCS_PER_SLAB, SLAB_COUNT, sliceLetters } from "../../utils/sliceLetters";

function discsOf(slab: number): { left: number; right: number }[] {
    const { centers, halfWidths } = sliceLetters();
    const discs: { left: number; right: number }[] = [];
    for (let disc = 0; disc < DISCS_PER_SLAB; disc++) {
        const index = slab * DISCS_PER_SLAB + disc;
        if (halfWidths[index] > 0) {
            discs.push({ left: centers[index] - halfWidths[index], right: centers[index] + halfWidths[index] });
        }
    }
    return discs;
}

describe("sliceLetters", () => {
    it("returns four discs for each of the 18 slabs", () => {
        const { centers, halfWidths } = sliceLetters();

        expect(SLAB_COUNT).toBe(18);
        expect(centers).toHaveLength(72);
        expect(halfWidths).toHaveLength(72);
    });

    it("cuts the two legs of A and the stem of Y at the bottom", () => {
        const discs = discsOf(0);

        expect(discs).toHaveLength(3);
        expect(discs[2].left).toBeCloseTo(0.7);
        expect(discs[2].right).toBeCloseTo(1.16);
    });

    it("cuts the tip of A and the two arms of Y at the top", () => {
        expect(discsOf(SLAB_COUNT - 1)).toHaveLength(3);
    });

    it("keeps every disc inside the letters and without overlap", () => {
        for (let slab = 0; slab < SLAB_COUNT; slab++) {
            const discs = discsOf(slab);
            expect(discs[0].left).toBeGreaterThanOrEqual(-1.75);
            expect(discs[discs.length - 1].right).toBeLessThanOrEqual(1.76);
            for (let disc = 1; disc < discs.length; disc++) {
                expect(discs[disc].left).toBeGreaterThanOrEqual(discs[disc - 1].right);
            }
        }
    });
});
