import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsSection } from "../../components/ProjectsSection";
import { IProjectDto } from "../../types/IProjectDto";
import { ProjectCategory } from "../../types/ProjectCategory";

const PERSONAL: IProjectDto = {
    id: "calculator",
    category: ProjectCategory.PERSONAL,
    title: "Calculator",
    stack: ["TypeScript", "Vite"],
    highlights: ["Adds numbers."],
    liveUrl: "https://calculator.example.com",
    repositoryUrl: "https://github.com/ada/calculator",
};
const ACADEMIC: IProjectDto = {
    ...PERSONAL,
    id: "movies",
    category: ProjectCategory.ACADEMIC,
    title: "Movies",
    liveUrl: null,
    repositoryUrl: null,
};

describe("ProjectsSection", () => {
    it("shows academic projects after the personal ones", () => {
        render(<ProjectsSection projects={[ACADEMIC, PERSONAL]} />);

        const headings = screen.getAllByRole("heading").map((heading) => heading.textContent);
        expect(headings).toEqual(["Projetos", "Calculator", "Projetos acadêmicos (IFMS)", "Movies"]);
    });

    it("links to the live site and to the repository", () => {
        render(<ProjectsSection projects={[PERSONAL]} />);

        expect(screen.getByText("TypeScript · Vite")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "calculator.example.com" })).toHaveAttribute("href", PERSONAL.liveUrl);
        expect(screen.getByRole("link", { name: "github.com/ada/calculator" })).toHaveAttribute("href", PERSONAL.repositoryUrl);
    });

    it("shows no links and no academic heading when there is nothing to show", () => {
        render(<ProjectsSection projects={[{ ...PERSONAL, liveUrl: null, repositoryUrl: null }]} />);

        expect(screen.queryByRole("link")).not.toBeInTheDocument();
        expect(screen.queryByRole("heading", { name: "Projetos acadêmicos (IFMS)" })).not.toBeInTheDocument();
    });
});
