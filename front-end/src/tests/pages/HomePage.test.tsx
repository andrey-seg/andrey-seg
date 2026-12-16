import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "../../pages/HomePage";

describe("HomePage", () => {
    it("shows the owner's name as the main heading", () => {
        render(<HomePage />);

        expect(screen.getByRole("heading", { level: 1, name: "Andrey Segobia" })).toBeInTheDocument();
    });
});
