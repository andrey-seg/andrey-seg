import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Testing Library only cleans up by itself when Vitest globals are enabled.
afterEach(() => {
    cleanup();
});

// jsdom does not implement the features below, so the tests use minimal versions of them.
vi.stubGlobal(
    "IntersectionObserver",
    class {
        observe(): void {}
        disconnect(): void {}
    },
);

vi.stubGlobal("matchMedia", (media: string) => ({
    matches: false,
    media,
    addEventListener: () => {},
    removeEventListener: () => {},
}));

HTMLDialogElement.prototype.showModal = function showModal(): void {
    this.open = true;
};

HTMLDialogElement.prototype.close = function close(): void {
    this.open = false;
    this.dispatchEvent(new Event("close"));
};

HTMLCanvasElement.prototype.getContext = () => null;

Element.prototype.scrollIntoView = () => {};
