// このリポジトリはアプリで、ライブラリとしての dist を持たない。
// /design-sync の変換器が読めるパッケージを .design-sync/.cache/pkg に作る。
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/postcss";
import postcss from "postcss";
import { build } from "vite";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const pkg = resolve(root, ".design-sync/.cache/pkg");

await build({ configFile: resolve(here, "vite.config.ts") });

const cssFile = resolve(here, "styles.css");
// base を絞らないと、リポジトリ内の文書に書いたクラス名まで拾って CSS に出力してしまう
const css = await postcss([tailwindcss({ base: here, optimize: false })]).process(
  readFileSync(cssFile, "utf8"),
  { from: cssFile },
);
mkdirSync(resolve(pkg, "dist"), { recursive: true });
writeFileSync(resolve(pkg, "dist/styles.css"), css.css);

execFileSync(
  process.execPath,
  [
    resolve(root, "node_modules/typescript/bin/tsc"),
    ...["-p", resolve(here, "tsconfig.json"), "--outDir", resolve(pkg, "dist/types")],
  ],
  { stdio: "inherit" },
);
writeFileSync(
  resolve(pkg, "package.json"),
  `${JSON.stringify(
    {
      name: "tv-news-with-tanstack",
      version: "0.1.0",
      type: "module",
      module: "dist/index.js",
      types: "dist/types/.design-sync/pkg-src/index.d.ts",
      peerDependencies: { react: "*", "react-dom": "*" },
    },
    null,
    2,
  )}\n`,
);
