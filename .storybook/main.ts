import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";
import type { PluginOption } from "vite";
// Storybook の main.ts では拡張子ありの相対 import が必要
import { mockModules } from "./mock-modules.ts";

const here = dirname(fileURLToPath(import.meta.url));
const srcDir = resolve(here, "../src");

/**
 * 依存の遅延最適化はテスト中のページリロードを招き、走っていたストーリーを落とす。
 * vitest.config.ts からも参照するので、ここを唯一の定義にする。
 */
export const optimizeDepsInclude = [
  "react",
  "react-dom/client",
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
];

/**
 * TanStack Start のプラグインは「クライアントのエントリは 1 つ」を前提にしている。
 * Storybook のビルドは iframe と vite-inject-mocker-entry の 2 エントリを持つので、
 * start-plugin-core 1.173 以降は manifest の収集で「multiple entries detected」と落ちる。
 * ストーリーは SSR の manifest を使わないので、manifest を作るプラグインだけ外す。
 * Start のプラグインを丸ごと外すと、残りが Start の設定を読めずに落ちる。
 */
const isStartManifestPlugin = (name: string) => name.startsWith("tanstack-start:start-manifest");

async function withoutStartManifestPlugins(plugins: PluginOption[]): Promise<PluginOption[]> {
  const out: PluginOption[] = [];
  for (const entry of plugins) {
    const plugin = await entry;
    if (Array.isArray(plugin)) {
      out.push(...(await withoutStartManifestPlugins(plugin)));
    } else if (plugin && !isStartManifestPlugin(plugin.name)) {
      out.push(plugin);
    }
  }
  return out;
}

const config: StorybookConfig = {
  // ストーリーは対象と同じ場所に置く（src/components/foo.stories.tsx）
  stories: ["../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-vitest", "@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/react-vite",

  async viteFinal(vite) {
    // vitest から走る storybook プロジェクトはこの設定を読まないので、
    // 同じ alias / optimizeDeps / mockModules を vitest.config.ts 側にも置いてある
    vite.plugins = await withoutStartManifestPlugins(vite.plugins ?? []);
    vite.plugins.push(mockModules());

    vite.resolve ??= {};
    vite.resolve.alias = Array.isArray(vite.resolve.alias)
      ? [...vite.resolve.alias, { find: "@", replacement: srcDir }]
      : { ...vite.resolve.alias, "@": srcDir };

    vite.optimizeDeps ??= {};
    vite.optimizeDeps.include = [...(vite.optimizeDeps.include ?? []), ...optimizeDepsInclude];

    return vite;
  },
};

export default config;
