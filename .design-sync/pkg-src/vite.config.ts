import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const src = resolve(root, "src");

// Storybook の .storybook/mock-modules.ts と同じ2つを差し替える
const replacements: Record<string, string> = {
  [resolve(src, "components/youtube-player")]: resolve(
    src,
    "components/__mocks__/youtube-player.js",
  ),
  [resolve(src, "contexts/video-player-context")]: resolve(here, "video-player-context.tsx"),
};

const replaceModules: Plugin = {
  name: "replace-modules",
  enforce: "pre",
  resolveId: (id) => replacements[id.replace(/^@\//, `${src}/`)] ?? null,
};

export default defineConfig({
  root: here,
  publicDir: false,
  plugins: [replaceModules],
  resolve: { alias: { "@": src } },
  oxc: { jsx: { runtime: "automatic" } },
  build: {
    outDir: resolve(root, ".design-sync/.cache/pkg/dist"),
    emptyOutDir: true,
    minify: false,
    cssMinify: false,
    lib: { entry: resolve(here, "index.ts"), formats: ["es"], fileName: "index" },
    rolldownOptions: { external: [/^react($|\/)/, /^react-dom($|\/)/] },
  },
});
