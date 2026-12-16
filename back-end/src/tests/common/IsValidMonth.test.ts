import { IsValidMonth } from "../../common/IsValidMonth";

describe("IsValidMonth", () => {
    it.each(["2026-01", "2026-12"])("accepts %p", (value) => {
        expect(IsValidMonth(value)).toBe(true);
    });

    it.each(["", "2026-00", "2026-13", "2026-1", "06/2026", "2026-06-01"])("rejects %p", (value) => {
        expect(IsValidMonth(value)).toBe(false);
    });
});
