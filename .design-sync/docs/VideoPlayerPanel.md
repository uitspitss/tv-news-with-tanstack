---
category: Player
---

放送局のニュース動画を再生する、ドラッグとリサイズができるフローティングパネルです。props はなく、状態は `VideoPlayerProvider` から受け取ります。

- **必ず `VideoPlayerProvider` の中に置きます。** 外に置くと `useVideoPlayer must be used within VideoPlayerProvider` の例外で描画が止まります。
- この `VideoPlayerProvider` はデザイン用です。実際のアプリでは同じ名前の Provider が URL の検索パラメータで状態を持ち、`initialBroadcast` と `initialIndex` はありません。
- 放送局が選ばれていないときは何も描画しません。最初から開いておくには `initialBroadcast` を渡します。
- 初期位置はウィンドウの右下です。座標は親要素の左上が基準なので、余白や `position` の無い、ページ直下の要素の先頭に置きます。余白のある親に入れると、その分だけずれて端が切れます。
- 動画の部分は「YouTube playlist …」という文字だけの仮表示です。実際のアプリではここに YouTube プレイヤーが入ります。
- ×ボタンか Esc キーで閉じます。

```ts
interface VideoPlayerProviderProps {
  children: React.ReactNode;
  initialBroadcast?: Broadcast | null;
  initialIndex?: number;
}

interface Broadcast {
  id: string;
  prefecture: string;
  broadcastName: string;
  channelURL: string;
  playlistId: string;
}

// VideoPlayerProvider の中で使う
function useVideoPlayer(): {
  selectedBroadcast: Broadcast | null;
  selectedIndex: number | undefined;
  openPlayer: (broadcast: Broadcast, index?: number) => void;
  closePlayer: () => void;
  updateIndex: (index: number) => void;
};
```

```jsx
const { VideoPlayerPanel, VideoPlayerProvider, useVideoPlayer } = window.BroadcastNoir;

const broadcast = {
  id: "hokkaido-htb",
  prefecture: "北海道",
  broadcastName: "HTB北海道ニュース",
  channelURL: "https://www.youtube.com/@htb_news",
  playlistId: "PLxxxxxxxxxxxxxxxxxxxx",
};

function BroadcastLabel() {
  const { selectedBroadcast, openPlayer } = useVideoPlayer();
  const active = selectedBroadcast?.id === broadcast.id;
  return (
    <button
      type="button"
      className={`broadcast-name ${active ? "broadcast-name--active" : ""}`}
      onClick={() => openPlayer(broadcast)}
    >
      {broadcast.broadcastName}
    </button>
  );
}

<VideoPlayerProvider>
  <VideoPlayerPanel />
  <main style={{ padding: 24 }}>
    <BroadcastLabel />
  </main>
</VideoPlayerProvider>
```
