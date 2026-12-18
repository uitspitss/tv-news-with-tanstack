import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import type { Broadcast } from "../../src/types/broadcast";

interface VideoPlayerContextValue {
  selectedBroadcast: Broadcast | null;
  selectedIndex: number | undefined;
  openPlayer: (broadcast: Broadcast, index?: number) => void;
  closePlayer: () => void;
  updateIndex: (index: number) => void;
}

interface VideoPlayerProviderProps {
  children: ReactNode;
  /** 最初から開いておく放送局。省略すると閉じた状態で始まる */
  initialBroadcast?: Broadcast | null;
  /** プレイリスト内の再生位置 */
  initialIndex?: number;
}

const VideoPlayerContext = createContext<VideoPlayerContextValue | null>(null);

/**
 * アプリ本体の Provider は TanStack Router の URL（useSearch({ from: "/" })）を状態に使うため、
 * ルーターの無いデザイン上では動かない。同じ context の形を React の state で満たす。
 * src/contexts/video-player-context.tsx の VideoPlayerContextValue と揃えておくこと。
 */
export function VideoPlayerProvider({
  children,
  initialBroadcast = null,
  initialIndex,
}: VideoPlayerProviderProps) {
  const [selected, setSelected] = useState<{ broadcast: Broadcast | null; index?: number }>({
    broadcast: initialBroadcast,
    index: initialIndex,
  });

  const value = useMemo<VideoPlayerContextValue>(
    () => ({
      selectedBroadcast: selected.broadcast,
      selectedIndex: selected.index,
      openPlayer: (broadcast, index) => setSelected({ broadcast, index }),
      closePlayer: () => setSelected({ broadcast: null }),
      updateIndex: (index) => setSelected((prev) => ({ ...prev, index })),
    }),
    [selected],
  );

  return <VideoPlayerContext.Provider value={value}>{children}</VideoPlayerContext.Provider>;
}

export function useVideoPlayer(): VideoPlayerContextValue {
  const context = useContext(VideoPlayerContext);
  if (!context) {
    throw new Error("useVideoPlayer must be used within VideoPlayerProvider");
  }
  return context;
}
