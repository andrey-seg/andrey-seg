import { IsFilledString } from "../../common/IsFilledString";

describe("IsFilledString", () => {
    it("accepts text", () => {
        expect(IsFilledString("text")).toBe(true);
    });

    it.each(["", "   ", null, undefined, 10])("rejects %p", (value) => {
        expect(IsFilledString(value)).toBe(false);
    });
});
