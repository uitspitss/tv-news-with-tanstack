import { VideoPlayerPanel, VideoPlayerProvider } from "tv-news-with-tanstack";

// ストーリーは storybook/test の mocked() で状態を作るので、同じデータを Provider で渡す。
// データは src/components/video-player-panel.stories.tsx の BROADCAST と揃えること。
const BROADCAST = {
  id: "hokkaido-htb",
  prefecture: "北海道",
  broadcastName: "HTB北海道ニュース",
  channelURL: "https://www.youtube.com/@htb_news",
  playlistId: "PLxxxxxxxxxxxxxxxxxxxx",
};

export const Open = () => (
  <VideoPlayerProvider initialBroadcast={BROADCAST} initialIndex={0}>
    <VideoPlayerPanel />
  </VideoPlayerProvider>
);
