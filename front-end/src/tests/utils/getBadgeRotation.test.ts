import { describe, expect, it } from "vitest";
import { getBadgeRotation } from "../../utils/getBadgeRotation";

describe("getBadgeRotation", () => {
    it("shows the back of the badge in the center", () => {
        expect(getBadgeRotation(0.5, 0.5)).toEqual({ x: 0, y: 180 });
    });

    it.each([
        ["top left", 0, 0, { x: 26, y: -34 }],
        ["top", 0.5, 0.1, { x: 26, y: 0 }],
        ["right", 0.9, 0.5, { x: 0, y: 34 }],
        ["bottom right edge", 1, 1, { x: -26, y: 34 }],
    ])("tilts towards the %s", (_region, horizontal, vertical, rotation) => {
        expect(getBadgeRotation(horizontal, vertical)).toEqual(rotation);
    });
});
