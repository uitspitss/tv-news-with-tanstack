# Broadcast Noir の使い方

日本のローカルテレビニュースを地図から見るアプリの、**ダーク専用**のデザインシステムです。ほぼ黒の背景に、赤（放送・選択中・エラー）とシアン（ホバー）だけを光らせます。ライトテーマはありません。

部品は `MapErrorFallback`・`MapLoadingIndicator`・`VideoPlayerPanel` の3つだけです。ボタン、カード、フォームなどの汎用部品はないので、下のトークンとクラスで組み立てます。

## セットアップ

- `body` に `className="noise-overlay scan-line"` を付けます。アプリ本体と同じ指定で、ごく薄い走査線が流れます（なくても部品は崩れません）。背景色・文字色・フォント（M PLUS 1）はスタイルシートが `body` に当てるので、指定は不要です。
- `VideoPlayerPanel` だけは `VideoPlayerProvider` で包みます。包まないと例外で描画が止まります。ほかの2つに Provider は要りません。

## スタイルの当て方

**1. トークン（基本はこれ）** — `style` や自分の CSS で `var(--*)` を使います。

| 用途 | トークン |
|---|---|
| 背景・文字 | `--background` `--foreground` `--card` `--muted` `--muted-foreground` |
| 強調 | `--primary`（赤） `--accent`（シアン） `--ring` `--border` |
| 発光 | `--broadcast-red` `--broadcast-red-soft` `--broadcast-red-glow` `--broadcast-cyan` `--broadcast-cyan-soft` `--broadcast-cyan-glow` |
| 浮いた面 | `--surface-glass` と `--surface-glass-border`（`backdrop-filter: blur(16px)` と組み合わせる） |
| 角丸 | `--radius`（6px） |

**2. 専用クラス** — アプリの見た目がそのまま入っています。

| クラス | 用途 |
|---|---|
| `broadcast-header` + `broadcast-title` | 上部に固定される高さ 44px のバーと、赤い点が点滅する見出し |
| `broadcast-name` / `broadcast-name--active` | 放送局ラベル。選択中は赤く光る |
| `error-card` `error-title` `error-message` | 上端に赤い線が入ったガラス面のカード |
| `error-retry-btn` | 唯一のボタンの見た目。ボタンが必要なときはこれを使う |
| `loading-pulse` `loading-text` | スピナーと、字間の広い小さな文字 |

**3. Tailwind のユーティリティ** — **ビルド済みのものしか効きません。** `bg-` `text-` `border-` + 色名（`background` `foreground` `card` `primary` `muted-foreground` `accent` など）、`rounded-sm`〜`rounded-2xl`、`text-xs`〜`text-2xl`、`gap-` `p-` `px-` `py-` + `1 2 3 4 6 8`、`flex` `grid` `flex-col` `items-center` `justify-between` などです。`bg-primary/50` のような透明度指定、`hover:`、`md:` は入っていないので、`style` で書きます。

文字は小さめが基調です（見出し 13〜14px・700、本文 13px、ラベル 11〜12px・600）。英字のラベルは大文字にして字間を広げます。

## 詳しい情報

- 全トークン: `tokens.css`、`tokens.json`
- 全クラスの定義: `components/bundle.css`
- 部品ごとの使い方: `components/<Name>/README.md`、型は `components/index.d.ts`

## 例

```jsx
const { VideoPlayerPanel, VideoPlayerProvider } = window.BroadcastNoir;

const broadcast = {
  id: "hokkaido-htb",
  prefecture: "北海道",
  broadcastName: "HTB北海道ニュース",
  channelURL: "https://www.youtube.com/@htb_news",
  playlistId: "PLxxxxxxxxxxxxxxxxxxxx",
};

<VideoPlayerProvider initialBroadcast={broadcast}>
  <VideoPlayerPanel />
  <header className="broadcast-header">
    <h1 className="broadcast-title">Japanese Local TV NEWS</h1>
  </header>
  <main className="flex flex-col gap-4" style={{ padding: "68px 24px 24px" }}>
    <section className="error-card">
      <h2 className="error-title">北海道</h2>
      <p className="error-message">ニュースを配信している放送局</p>
      <button type="button" className="broadcast-name broadcast-name--active">
        HTB北海道ニュース
      </button>
    </section>
  </main>
</VideoPlayerProvider>
```
