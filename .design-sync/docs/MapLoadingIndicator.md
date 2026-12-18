---
category: Map
---

地図を読み込んでいる間、画面全体に出すローディング表示です。props はありません。

- 高さは `100vh`、幅は 100% です。中央に赤いスピナーと「Loading Map」を出します。
- 小さなスピナーだけが欲しいときは、このコンポーネントではなく CSS クラス `loading-pulse` を使い、`style` で大きさを変えます。

```jsx
const { MapLoadingIndicator } = window.BroadcastNoir;

<MapLoadingIndicator />
```

```jsx
<div className="loading-pulse" style={{ width: 28, height: 28 }} />
```
