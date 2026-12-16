import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TechnologiesSection } from "../../components/TechnologiesSection";

const TECHNOLOGIES = [
    { id: "html5", name: "HTML5", description: "Structures pages." },
    { id: "sql", name: "SQL", description: "Queries data." },
];

function renderSection(): void {
    render(
        <TechnologiesSection
            technologies={TECHNOLOGIES}
            skillGroups={[{ id: "back-end", name: "Back-end", skills: ["Node.js", "NestJS"] }]}
        />,
    );
}

describe("TechnologiesSection", () => {
    it("offers each technology once, ignoring the copy used by the belt", () => {
        renderSection();

        const names = screen.getAllByRole("button").map((button) => button.textContent);
        expect(names).toEqual(["HTML5", "SQL"]);
        expect(screen.getByText("Node.js, NestJS")).toBeInTheDocument();
    });

    it("opens the window of the chosen technology and closes it with the button", async () => {
        const user = userEvent.setup();
        renderSection();
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "SQL" }));

        const dialog = screen.getByRole("dialog", { name: "SQL" });
        expect(within(dialog).getByText("Queries data.")).toBeInTheDocument();

        await user.click(within(dialog).getByRole("button", { name: "Fechar" }));

        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("closes on a click outside the content, but not on a click inside it", async () => {
        const user = userEvent.setup();
        renderSection();
        await user.click(screen.getByRole("button", { name: "HTML5" }));

        await user.click(screen.getByText("Structures pages."));
        expect(screen.getByRole("dialog")).toBeInTheDocument();

        await user.click(screen.getByRole("dialog"));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
});
