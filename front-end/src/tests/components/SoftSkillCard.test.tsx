import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SoftSkillCard } from "../../components/SoftSkillCard";

const TEAMWORK = { id: "teamwork", title: "Teamwork", summary: "Works well with others." };

describe("SoftSkillCard", () => {
    it("is not expandable without details", () => {
        render(<SoftSkillCard softSkill={{ ...TEAMWORK, details: null }} />);

        expect(screen.getByText("Works well with others.")).toBeInTheDocument();
        expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });

    it("opens the details on click", async () => {
        const user = userEvent.setup();
        render(<SoftSkillCard softSkill={{ ...TEAMWORK, details: "Full story." }} />);
        expect(screen.getByText("Full story.")).not.toBeVisible();

        await user.click(screen.getByText("Teamwork"));

        expect(screen.getByText("Full story.")).toBeVisible();
    });
});
