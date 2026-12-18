import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";
import type { PluginOption } from "vite";
import base from "../../.storybook/main.ts";

const here = dirname(fileURLToPath(import.meta.url));

/**
 * TanStack Start のプラグインはビルドのエントリをアプリのものに差し替えるので、
 * storybook build が成功表示のまま iframe.html を出さない。
 * ストーリーはルーターも SSR も使わないので、参照用のビルドでは TanStack 系を全部外す。
 */
async function withoutTanStack(plugins: PluginOption[]): Promise<PluginOption[]> {
  const out: PluginOption[] = [];
  for (const entry of plugins) {
    const plugin = await entry;
    if (Array.isArray(plugin)) out.push(...(await withoutTanStack(plugin)));
    else if (plugin && !/tanstack/i.test(plugin.name)) out.push(plugin);
  }
  return out;
}

const config: StorybookConfig = {
  ...base,
  stories: ["../../src/**/*.stories.tsx"],
  previewHead: (head) =>
    `${head ?? ""}${readFileSync(resolve(here, "../../.storybook/preview-head.html"), "utf8")}`,
  async viteFinal(vite, options) {
    vite.plugins = await withoutTanStack(vite.plugins ?? []);
    return (await base.viteFinal?.(vite, options)) ?? vite;
  },
};

export default config;
