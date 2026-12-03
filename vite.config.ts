import babel from "@rolldown/plugin-babel";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ mode }) => ({
  server: {
    port: 3000,
  },
  resolve: mode === "production" ? { alias: { "react-scan": "/dev/null" } } : undefined,
  plugins: [
    devtools(),
    tsConfigPaths(),
    tanstackStart(),
    // react's vite plugin must come after start's vite plugin
    viteReact(),
    // @vitejs/plugin-react 6 は babel オプションを持たない（Vite 8 / Rolldown で oxc に移った）。
    // React Compiler は Babel 版を @rolldown/plugin-babel 経由で掛ける
    babel({ presets: [reactCompilerPreset()] }),
  ],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
  },
}));
