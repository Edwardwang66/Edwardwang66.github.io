import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { configDefaults } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  base: "/",
  define: {
    // Vercel sets VERCEL=1 during its builds. Its analytics script only exists
    // on Vercel, so GitHub Pages builds leave it out instead of logging a 404.
    __VERCEL_ANALYTICS__: JSON.stringify(process.env.VERCEL === "1"),
  },
  test: {
    environment: "jsdom",
    environmentOptions: { jsdom: { pretendToBeVisual: true } },
    setupFiles: ["./src/test/domPolyfills.js", "./src/test/setup.js"],
    css: true,
    globals: true,
    exclude: [...configDefaults.exclude, "e2e/**", ".worktrees/**"],
  },
});
