import { useEffect, useRef } from "react";

const MOUSE_QUERY = "(hover: hover) and (pointer: fine)";
const HIDE_CURSOR_CLASS = "hide-native-cursor";

export function useFollowPointer<T extends HTMLElement>() {
    const ref = useRef<T>(null);

    useEffect(() => {
        const layer = ref.current;

        // Without popover support the layer would stay behind the dialogs, so the native cursor is kept.
        if (!layer || !window.matchMedia(MOUSE_QUERY).matches || typeof layer.showPopover !== "function") {
            return;
        }

        const page = document.documentElement;
        const listeners = new AbortController();
        const options = { signal: listeners.signal, passive: true };
        let coveredDialog: Element | null = null;

        // The last element to open is the one on top, so the layer opens again after each dialog.
        function stayOnTop(): void {
            const dialog = document.querySelector("dialog[open]");
            if (dialog && dialog !== coveredDialog) {
                layer?.hidePopover();
                layer?.showPopover();
            }
            coveredDialog = dialog;
        }

        function follow(event: PointerEvent): void {
            if (event.pointerType === "touch") {
                return;
            }
            stayOnTop();
            page.classList.add(HIDE_CURSOR_CLASS);
            layer?.style.setProperty("transform", `translate(${event.clientX}px, ${event.clientY}px)`);
            layer?.toggleAttribute("data-visible", true);
        }

        function hide(): void {
            layer?.toggleAttribute("data-visible", false);
        }

        function press(): void {
            layer?.toggleAttribute("data-pressed", true);
        }

        function release(): void {
            layer?.toggleAttribute("data-pressed", false);
        }

        layer.showPopover();
        document.addEventListener("pointermove", follow, options);
        document.addEventListener("pointerdown", press, options);
        document.addEventListener("pointerup", release, options);
        document.addEventListener("pointercancel", release, options);
        document.addEventListener("toggle", stayOnTop, { ...options, capture: true });
        page.addEventListener("pointerleave", hide, options);

        return () => {
            listeners.abort();
            page.classList.remove(HIDE_CURSOR_CLASS);
            hide();
            release();
            layer.hidePopover();
        };
    }, []);

    return ref;
}
