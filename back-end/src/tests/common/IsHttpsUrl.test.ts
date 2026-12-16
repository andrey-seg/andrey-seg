import { IsHttpsUrl } from "../../common/IsHttpsUrl";

describe("IsHttpsUrl", () => {
    it.each(["https://example.com", "https://app.example.com/", "https://example.com/in/ada-1"])("accepts %p", (value) => {
        expect(IsHttpsUrl(value)).toBe(true);
    });

    it.each(["", "example.com", "http://example.com", "https://example", "https://exa mple.com", "javascript:alert(1)"])("rejects %p", (value) => {
        expect(IsHttpsUrl(value)).toBe(false);
    });
});
