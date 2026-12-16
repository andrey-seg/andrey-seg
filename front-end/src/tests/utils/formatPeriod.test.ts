import { describe, expect, it } from "vitest";
import { formatMonth } from "../../utils/formatMonth";
import { formatPeriod } from "../../utils/formatPeriod";

describe("formatMonth", () => {
    it("shows month before year", () => {
        expect(formatMonth("2026-06")).toBe("06/2026");
    });
});

describe("formatPeriod", () => {
    it("shows both ends", () => {
        expect(formatPeriod("2025-03", "2025-09")).toBe("03/2025 – 09/2025");
    });

    it("shows 'atual' when there is no end", () => {
        expect(formatPeriod("2026-06", null)).toBe("06/2026 – atual");
    });
});
