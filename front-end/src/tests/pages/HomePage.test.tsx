import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "../../pages/HomePage";
import { getProfile } from "../../services/profileService";
import { CreateProfile } from "../CreateProfile";

vi.mock("../../services/profileService");

describe("HomePage", () => {
    beforeEach(() => {
        vi.mocked(getProfile).mockReset();
    });

    it("shows a loading message and then the profile", async () => {
        vi.mocked(getProfile).mockResolvedValue({ success: true, data: CreateProfile() });

        render(<HomePage />);

        expect(screen.getByRole("status")).toHaveTextContent("Carregando currículo…");
        expect(await screen.findByRole("heading", { level: 1, name: "Ada Lovelace" })).toBeInTheDocument();
        expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });

    it("offers links to the projects and contact sections", async () => {
        vi.mocked(getProfile).mockResolvedValue({ success: true, data: CreateProfile() });

        render(<HomePage />);

        expect(await screen.findByRole("link", { name: "Ver projetos" })).toHaveAttribute("href", "#projetos");
        expect(screen.getByRole("link", { name: "Entrar em contato" })).toHaveAttribute("href", "#contato");
        expect(screen.getByRole("contentinfo")).toHaveAttribute("id", "contato");
    });

    it("shows the error and loads the profile after 'Tentar de novo'", async () => {
        const user = userEvent.setup();
        vi.mocked(getProfile).mockResolvedValueOnce({ success: false, error: "Could not reach the server" });
        vi.mocked(getProfile).mockResolvedValueOnce({ success: true, data: CreateProfile() });
        render(<HomePage />);
        expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível carregar o currículo.");

        await user.click(screen.getByRole("button", { name: "Tentar de novo" }));

        expect(await screen.findByRole("heading", { level: 1, name: "Ada Lovelace" })).toBeInTheDocument();
    });

    it("shows a message when there is no content", async () => {
        vi.mocked(getProfile).mockResolvedValue({ success: true });

        render(<HomePage />);

        expect(await screen.findByText("O currículo ainda não tem conteúdo.")).toBeInTheDocument();
    });
});
