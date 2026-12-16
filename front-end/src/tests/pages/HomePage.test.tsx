import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "../../pages/HomePage";
import { getProfile } from "../../services/profileService";
import { CreateProfile } from "../CreateProfile";

vi.mock("../../services/profileService");

async function skipLoader(): Promise<void> {
    await userEvent.click(screen.getByRole("button", { name: "Pular abertura" }));
}

describe("HomePage", () => {
    beforeEach(() => {
        vi.mocked(getProfile).mockReset();
    });

    it("shows the profile only after the loader leaves", async () => {
        vi.mocked(getProfile).mockResolvedValue({ success: true, data: CreateProfile() });
        render(<HomePage />);
        expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();

        await skipLoader();

        expect(await screen.findByRole("heading", { level: 1, name: "Ada Lovelace" })).toBeInTheDocument();
    });

    it("leaves the loader by itself when the data arrives", async () => {
        vi.mocked(getProfile).mockResolvedValue({ success: true, data: CreateProfile() });

        render(<HomePage />);

        expect(await screen.findByRole("heading", { level: 1 }, { timeout: 2500 })).toBeInTheDocument();
    });

    it("shows the error and loads the profile after 'Tentar de novo'", async () => {
        vi.mocked(getProfile).mockResolvedValueOnce({ success: false, error: "Could not reach the server" });
        vi.mocked(getProfile).mockResolvedValueOnce({ success: true, data: CreateProfile() });
        render(<HomePage />);
        await skipLoader();
        expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível carregar o currículo.");

        await userEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));

        expect(await screen.findByRole("heading", { level: 1, name: "Ada Lovelace" })).toBeInTheDocument();
    });
});
