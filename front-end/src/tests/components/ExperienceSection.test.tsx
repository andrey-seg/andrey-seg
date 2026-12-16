import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExperienceSection } from "../../components/ExperienceSection";
import { IExperienceDto } from "../../types/IExperienceDto";

const CURRENT: IExperienceDto = {
    id: "current",
    role: "Programmer",
    company: null,
    location: "London",
    startMonth: "2026-06",
    endMonth: null,
    highlights: ["Wrote the first program."],
};
const PREVIOUS: IExperienceDto = {
    id: "previous",
    role: "Support",
    company: "Example Ltd",
    location: null,
    startMonth: "2025-03",
    endMonth: "2025-09",
    highlights: ["Helped users."],
};

describe("ExperienceSection", () => {
    it("lists the jobs in the order received, with company, period and location", () => {
        render(<ExperienceSection experiences={[CURRENT, PREVIOUS]} />);

        const roles = screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent);
        expect(roles).toEqual(["Programmer", "Support"]);
        expect(screen.getByText("06/2026 – atual · London")).toBeInTheDocument();
        expect(screen.getByText("Example Ltd · 03/2025 – 09/2025")).toBeInTheDocument();
        expect(screen.getByText("Helped users.")).toBeInTheDocument();
    });

    it("is hidden when there are no jobs", () => {
        render(<ExperienceSection experiences={[]} />);

        expect(screen.queryByRole("heading", { name: "Experiência" })).not.toBeInTheDocument();
    });
});
