import { useEffect, useRef } from "react";
import { MapErrorFallback } from "tv-news-with-tanstack";

const error = new Error("Failed to fetch prefecture-offices.json (500)");

export const WithoutRetry = () => <MapErrorFallback error={error} showDetails={false} />;

export const WithRetry = () => (
  <MapErrorFallback error={error} showDetails={false} onRetry={() => {}} />
);

// 詳細の開閉は <details> 任せで prop が無い。ストーリーは play でクリックして開いている
export const WithDetails = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector("details")?.setAttribute("open", "");
  }, []);
  return (
    <div ref={ref}>
      <MapErrorFallback error={error} showDetails onRetry={() => {}} />
    </div>
  );
};
