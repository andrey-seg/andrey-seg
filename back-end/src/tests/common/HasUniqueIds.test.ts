import { HasUniqueIds } from "../../common/HasUniqueIds";

describe("HasUniqueIds", () => {
    it("accepts an empty list and different ids", () => {
        expect(HasUniqueIds([])).toBe(true);
        expect(HasUniqueIds([{ id: "a" }, { id: "b" }])).toBe(true);
    });

    it("rejects repeated ids", () => {
        expect(HasUniqueIds([{ id: "a" }, { id: "a" }])).toBe(false);
    });
});
