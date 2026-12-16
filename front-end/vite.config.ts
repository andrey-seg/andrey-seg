import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// GitHub Pages serves the site from a folder with the name of the repository.
const PUBLISHED_PATH = "/andrey-seg/";

export default defineConfig(({ command, isPreview }) => ({
    base: command === "build" || isPreview ? PUBLISHED_PATH : "/",
    plugins: [react(), tailwindcss()],
    test: {
        environment: "jsdom",
        setupFiles: "./src/tests/setup.ts",
    },
}));
