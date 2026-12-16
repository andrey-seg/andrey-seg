import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactFooter } from "../../components/ContactFooter";
import { CreateProfile } from "../CreateProfile";

describe("ContactFooter", () => {
    it("links to e-mail, LinkedIn and GitHub", () => {
        render(<ContactFooter contact={CreateProfile().contact} resumeUrl={null} />);

        expect(screen.getByRole("link", { name: "E-mail" })).toHaveAttribute("href", "mailto:ada@example.com");
        expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://linkedin.com/in/ada");
        expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/ada");
        expect(screen.getByText("ada@example.com · (00) 00000-0000 · London, UK")).toBeInTheDocument();
    });

    it("shows the PDF button only when the file exists", () => {
        const { rerender } = render(<ContactFooter contact={CreateProfile().contact} resumeUrl={null} />);
        expect(screen.queryByRole("link", { name: "Baixar PDF" })).not.toBeInTheDocument();

        rerender(<ContactFooter contact={CreateProfile().contact} resumeUrl="/resume.pdf" />);

        expect(screen.getByRole("link", { name: "Baixar PDF" })).toHaveAttribute("href", "/resume.pdf");
        expect(screen.getByRole("link", { name: "Baixar PDF" })).toHaveAttribute("download");
    });
});
