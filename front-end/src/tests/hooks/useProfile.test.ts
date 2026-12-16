import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useProfile } from "../../hooks/useProfile";
import { getProfile } from "../../services/profileService";
import { CreateProfile } from "../CreateProfile";

vi.mock("../../services/profileService");

describe("useProfile", () => {
    beforeEach(() => {
        vi.mocked(getProfile).mockReset();
    });

    it("starts loading and then exposes the profile", async () => {
        vi.mocked(getProfile).mockResolvedValue({ success: true, data: CreateProfile() });

        const { result } = renderHook(() => useProfile());

        expect(result.current.loading).toBe(true);
        await waitFor(() => expect(result.current.loading).toBe(false));
        expect(result.current.profile).toEqual(CreateProfile());
        expect(result.current.error).toBeNull();
    });

    it("exposes the error and clears it after a successful reload", async () => {
        vi.mocked(getProfile).mockResolvedValueOnce({ success: false, error: "Could not reach the server" });
        vi.mocked(getProfile).mockResolvedValueOnce({ success: true, data: CreateProfile() });
        const { result } = renderHook(() => useProfile());
        await waitFor(() => expect(result.current.error).toBe("Could not reach the server"));

        await act(() => result.current.reload());

        expect(result.current.error).toBeNull();
        expect(result.current.profile).toEqual(CreateProfile());
    });
});
