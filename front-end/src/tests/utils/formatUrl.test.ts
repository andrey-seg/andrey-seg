import { describe, expect, it } from "vitest";
import { formatUrl } from "../../utils/formatUrl";

describe("formatUrl", () => {
    it("removes the protocol and the final slash", () => {
        expect(formatUrl("https://example.com/")).toBe("example.com");
        expect(formatUrl("https://github.com/ada/engine")).toBe("github.com/ada/engine");
    });
});
