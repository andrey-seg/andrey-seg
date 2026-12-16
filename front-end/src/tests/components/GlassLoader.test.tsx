import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GlassLoader } from "../../components/GlassLoader";

function advance(milliseconds: number): void {
    act(() => {
        vi.advanceTimersByTime(milliseconds);
    });
}

describe("GlassLoader", () => {
    const onDone = vi.fn();

    beforeEach(() => {
        vi.useFakeTimers();
        onDone.mockReset();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("stays for at least 1.6 s even when the data is ready", () => {
        render(<GlassLoader ready onDone={onDone} />);

        advance(1599);
        expect(onDone).not.toHaveBeenCalled();

        advance(1);
        expect(onDone).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole("button", { name: "Pular abertura" })).not.toBeInTheDocument();
    });

    it("waits for the data and explains the delay after 4 s", () => {
        const { rerender } = render(<GlassLoader ready={false} onDone={onDone} />);

        advance(3999);
        expect(screen.getByRole("status")).toHaveTextContent("Carregando currículo…");
        advance(1);
        expect(screen.getByRole("status")).toHaveTextContent("Acordando o servidor…");
        expect(onDone).not.toHaveBeenCalled();

        rerender(<GlassLoader ready onDone={onDone} />);
        expect(onDone).toHaveBeenCalledTimes(1);
    });

    it("leaves at once when dismissed and is removed after the fade", () => {
        const { container } = render(<GlassLoader ready={false} onDone={onDone} />);

        fireEvent.click(screen.getByRole("button", { name: "Pular abertura" }));

        expect(onDone).toHaveBeenCalledTimes(1);
        advance(450);
        expect(container).toBeEmptyDOMElement();
    });

    it("shows the letters as text without WebGL2", () => {
        render(<GlassLoader ready={false} onDone={onDone} />);

        expect(screen.getByText("AY")).toBeInTheDocument();
    });
});
