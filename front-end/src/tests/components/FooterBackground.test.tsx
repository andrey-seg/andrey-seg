import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FooterBackground } from "../../components/FooterBackground";

describe("FooterBackground", () => {
    let notify: (isIntersecting: boolean) => void;
    let rootMargin: string | undefined;

    beforeEach(() => {
        vi.stubGlobal(
            "IntersectionObserver",
            class {
                constructor(callback: (entries: { isIntersecting: boolean }[]) => void, options?: { rootMargin?: string }) {
                    rootMargin = options?.rootMargin;
                    notify = (isIntersecting) => callback([{ isIntersecting }]);
                }
                observe(): void {}
                disconnect(): void {}
            },
        );
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("exists only while the footer is near the screen", () => {
        const { container } = render(<FooterBackground />);
        expect(rootMargin).toBe("300px");
        expect(container.querySelector("canvas")).not.toBeInTheDocument();

        act(() => notify(true));
        expect(container.querySelector("canvas")).toBeInTheDocument();

        act(() => notify(false));
        expect(container.querySelector("canvas")).not.toBeInTheDocument();
    });

    it("is hidden from screen readers", () => {
        const { container } = render(<FooterBackground />);

        expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    });
});
