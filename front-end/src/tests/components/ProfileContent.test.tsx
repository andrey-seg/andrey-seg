import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProfileContent } from "../../components/ProfileContent";
import { CreateProfile } from "../CreateProfile";

describe("ProfileContent", () => {
    it("shows a loading message", () => {
        render(<ProfileContent profile={null} loading error={null} onRetry={vi.fn()} />);

        expect(screen.getByRole("status")).toHaveTextContent("Carregando currículo…");
    });

    it("shows the error and offers to try again", async () => {
        const onRetry = vi.fn();
        render(<ProfileContent profile={null} loading={false} error="Could not reach the server" onRetry={onRetry} />);
        expect(screen.getByRole("alert")).toHaveTextContent("Não foi possível carregar o currículo.");

        await userEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));

        expect(onRetry).toHaveBeenCalledTimes(1);
    });

    it("shows a message when there is no content", () => {
        render(<ProfileContent profile={null} loading={false} error={null} onRetry={vi.fn()} />);

        expect(screen.getByText("O currículo ainda não tem conteúdo.")).toBeInTheDocument();
    });

    it("links to the projects and contact sections", () => {
        render(<ProfileContent profile={CreateProfile()} loading={false} error={null} onRetry={vi.fn()} />);

        expect(screen.getByRole("link", { name: "Ver projetos" })).toHaveAttribute("href", "#projetos");
        expect(screen.getByRole("link", { name: "Entrar em contato" })).toHaveAttribute("href", "#contato");
        expect(screen.getByRole("contentinfo")).toHaveAttribute("id", "contato");
    });
});
