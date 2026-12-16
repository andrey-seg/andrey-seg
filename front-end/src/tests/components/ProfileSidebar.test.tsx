import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProfileSidebar } from "../../components/ProfileSidebar";

describe("ProfileSidebar", () => {
    it("marks only the unfinished course as in progress", () => {
        render(
            <ProfileSidebar
                education={[
                    { id: "a", course: "Mathematics", institution: "University", startMonth: "2025-03", endMonth: "2027-12", inProgress: true },
                    { id: "b", course: "Logic", institution: "College", startMonth: "2022-03", endMonth: "2025-12", inProgress: false },
                ]}
                certifications={[]}
                awards={[]}
                languages={[]}
            />,
        );

        expect(screen.getByText("University · 03/2025 – 12/2027 (em andamento)")).toBeInTheDocument();
        expect(screen.getByText("College · 03/2022 – 12/2025")).toBeInTheDocument();
    });

    it("hides the groups that have no items", () => {
        render(
            <ProfileSidebar
                education={[]}
                certifications={[]}
                awards={[]}
                languages={[{ id: "english", name: "English", level: "Native" }]}
            />,
        );

        const groups = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
        expect(groups).toEqual(["Idiomas"]);
        expect(screen.getByText("Native")).toBeInTheDocument();
    });
});
