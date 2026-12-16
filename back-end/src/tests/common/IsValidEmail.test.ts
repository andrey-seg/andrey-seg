import { IsValidEmail } from "../../common/IsValidEmail";

describe("IsValidEmail", () => {
    it("accepts a complete address", () => {
        expect(IsValidEmail("ada@example.com")).toBe(true);
    });

    it.each(["", "ada", "ada@example", "ada @example.com", "@example.com"])("rejects %p", (value) => {
        expect(IsValidEmail(value)).toBe(false);
    });
});
