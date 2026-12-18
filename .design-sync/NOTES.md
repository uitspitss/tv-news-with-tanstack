# /design-sync メモ

## 準備

- このリポジトリはアプリなので、ライブラリの dist がない。`bun .design-sync/pkg-src/build.mjs`（`buildCmd`）が `.design-sync/.cache/pkg` に JS・CSS・型を作り、変換器はそれを読む。
- `bun.lock` は形式 v2。bun 1.3 系では読めず、`--frozen-lockfile` が「lockfile had changes」で落ちる。bun 1.4 以降で `bun install --frozen-lockfile` する。手元の bun を変えずに済ませるなら `bunx bun@1.4.5 install --frozen-lockfile`。
- 参照用 Storybook は `bunx --no-install storybook build -c .design-sync/sb-config -o "$PWD/.design-sync/sb-reference"` で作る。**`-c .storybook` は使わない**: @tanstack/react-start 1.170 のプラグインがエントリをアプリのものに差し替え、成功表示（exit 0）のまま `iframe.html` が出ない。`sb-config` は `.storybook` を読み込み、TanStack 系のプラグインだけ外している。
- ドライバー（/design-sync 付属のスクリプトで、Node 前提なので `node` で動かす）: `node .ds-sync/resync.mjs --config .design-sync/config.json --node-modules ./node_modules --entry .design-sync/.cache/pkg/dist/index.js --out ./ds-bundle`（再同期では `--remote .design-sync/.cache/remote-sync.json` を足す）

## 差し替えているもの

- `VideoPlayerProvider` / `useVideoPlayer`: 本物は TanStack Router の URL を状態に使うため、`pkg-src/video-player-context.tsx`（React の state 版）を配っている。
- `YouTubePlayer`: 本物は YouTube の IFrame API を読みに行くため、リポジトリの `src/components/__mocks__/youtube-player.js` を使う。デザイン上では文字だけの仮表示になる。

- `--font-sans`: アプリでは Tailwind の既定値のまま（書体は `body` に直接指定）。`pkg-src/styles.css` で `body` と同じ M PLUS 1 の並びに上書きしている。

## プレビュー

- ストーリーのファイル名が kebab-case なので、変換器は import 先をコンポーネントと認識できず、ソースの複製を描画してしまう。生成プレビューを使うものは `storyImports.shim` にパスを足す（`_preview/<Name>.js` に `// src/components/` が残っていたら漏れ）。

- `VideoPlayerPanel.tsx`: ストーリーは `mocked(useVideoPlayer)` で状態を作り、変換後は動かないので自作。`close-button` と `escape-closes-player` は操作テスト（見た目は Open と同じか閉じた状態）、`closed` は何も描画しないので skip。
- `MapErrorFallback.tsx`: ストーリーの play が詳細を開くので、同じ状態を作るために自作。`cardMode: single` は、高さ 100vh の表示がグリッドだと縦長に潰れるため。
- `MapLoadingIndicator` の `css-check` は CSS が読めているかのテストで、見た目は Default と同じなので skip。
- `VideoPlayerPanel` の比較シートは右端が 24px 切れる。撮影時だけ付く body の余白が原因で、カードの通常表示では起きない。

## 既知の警告（対応不要）

- `! preview decorator bundle failed: Could not resolve "tailwindcss"`: `.storybook/preview.tsx` が `globals.css` を読むため。デコレーターは余白と背景色だけで、背景色は CSS の base が当てている。
- `[FONT_REMOTE] "IBM Plex Mono"`: アプリも読み込んでいない。`.error-details pre` は次の候補の M PLUS 1 で表示され、アプリと同じ見た目になる。

## Re-sync risks

- `pkg-src/video-player-context.tsx` は手で写した型。`src/contexts/video-player-context.tsx` の `VideoPlayerContextValue` が変わったら揃える。
- `previews/VideoPlayerPanel.tsx` の放送局データと、`previews/MapErrorFallback.tsx` の error は、ストーリーの写し。
- `docs/*.md` と `conventions.md` は文言・props・クラス名を書き写している。コンポーネントや `globals.css` を変えたら確認する。
- `pkg-src/styles.css` の Google Fonts の URL は `src/routes/__root.tsx` と `.storybook/preview-head.html` の写し。`@source inline` の色名は `globals.css` の `@theme` と揃える。
- コンポーネントを増やすときは、`pkg-src/index.ts` の export、`titleMap`、`docsMap` に足す。ストーリーが無いものは同期されない。
