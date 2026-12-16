import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UserPointer } from "../../components/UserPointer";

function stubMouse(hasMouse: boolean): void {
    vi.stubGlobal("matchMedia", () => ({ matches: hasMouse }));
}

function movePointer(pointerType: string): void {
    fireEvent(document, new PointerEvent("pointermove", { clientX: 120, clientY: 80, pointerType }));
}

function getLayer(): HTMLElement {
    const layer = screen.getByText("você").parentElement;
    if (!layer) {
        throw new Error("Pointer layer not found");
    }
    return layer;
}

describe("UserPointer", () => {
    const showPopover = vi.fn();

    beforeEach(() => {
        showPopover.mockReset();
        HTMLElement.prototype.showPopover = showPopover;
        HTMLElement.prototype.hidePopover = vi.fn();
        stubMouse(true);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("hides the native cursor only after the first movement", () => {
        render(<UserPointer />);
        expect(document.documentElement).not.toHaveClass("hide-native-cursor");

        movePointer("mouse");

        expect(document.documentElement).toHaveClass("hide-native-cursor");
        expect(getLayer()).toHaveAttribute("data-visible");
        expect(getLayer()).toHaveStyle({ transform: "translate(120px, 80px)" });
    });

    it("ignores touch and devices without a mouse", () => {
        const { unmount } = render(<UserPointer />);
        movePointer("touch");
        expect(document.documentElement).not.toHaveClass("hide-native-cursor");
        unmount();

        stubMouse(false);
        render(<UserPointer />);
        movePointer("mouse");
        expect(document.documentElement).not.toHaveClass("hide-native-cursor");
    });

    it("goes back above a dialog that opens", () => {
        render(<UserPointer />);
        movePointer("mouse");
        expect(showPopover).toHaveBeenCalledTimes(1);

        const dialog = document.createElement("dialog");
        document.body.append(dialog);
        dialog.showModal();
        movePointer("mouse");
        movePointer("mouse");

        expect(showPopover).toHaveBeenCalledTimes(2);
        dialog.remove();
    });

    it("gives the native cursor back when it is removed", () => {
        const { unmount } = render(<UserPointer />);
        movePointer("mouse");

        unmount();

        expect(document.documentElement).not.toHaveClass("hide-native-cursor");
    });
});
