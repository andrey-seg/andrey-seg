import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getProfile } from "../../services/profileService";
import { CreateProfile } from "../CreateProfile";

describe("getProfile", () => {
    const fetchMock = vi.fn<typeof fetch>();

    beforeEach(() => {
        fetchMock.mockReset();
        vi.stubGlobal("fetch", fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("returns the API response", async () => {
        fetchMock.mockResolvedValue(Response.json({ success: true, data: CreateProfile() }));

        expect(await getProfile()).toEqual({ success: true, data: CreateProfile() });
        expect(fetchMock).toHaveBeenCalledWith(expect.stringMatching(/\/profile$/));
    });

    it("keeps the error sent by the API", async () => {
        fetchMock.mockResolvedValue(Response.json({ success: false, error: "Profile not found" }, { status: 400 }));

        expect(await getProfile()).toEqual({ success: false, error: "Profile not found" });
    });

    it("fails without throwing when the network is down", async () => {
        fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));

        expect(await getProfile()).toEqual({ success: false, error: "Could not reach the server" });
    });

    it("fails without throwing when the answer is not JSON", async () => {
        fetchMock.mockResolvedValue(new Response("<html></html>"));

        expect(await getProfile()).toEqual({ success: false, error: "Could not reach the server" });
    });
});
