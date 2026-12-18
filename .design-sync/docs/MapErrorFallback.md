---
category: Map
---

データの読み込みに失敗したときに、画面全体に出すエラー表示です。

- 高さは `100vh`、幅は 100% で、中央に最大 420px のカードを置きます。カードだけを小さく埋め込む用途には使えません。
- 見出しと本文は「地図データの読み込みに失敗しました」「ネットワーク接続を確認して、再度お試しください。」で固定です。文言を変える prop はありません。
- `onRetry` を渡したときだけ「再試行」ボタンが出ます。
- `showDetails` を `true` にすると、折りたたみの「エラーの詳細」に `error.message` が出ます。開発者向けなので、利用者向けの画面では省略します（既定は非表示）。

```jsx
const { MapErrorFallback } = window.BroadcastNoir;

<MapErrorFallback error={new Error("Failed to fetch")} onRetry={() => reload()} />
```
