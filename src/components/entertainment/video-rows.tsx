"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { stopAllVideos } from "@/components/video/playback";
import { CardRow } from "./card-row";

export type VideoSort = "newest" | "oldest" | "mostViewed";

/**
 * A rendered video card plus what the sorts need: its date (when YouTube published it, or when we added it if YouTube
 * didn't say), its place in the list, and its YouTube views.
 */
export type SortableVideo = { key: string; date: number; order: number; views: number | null; node: React.ReactNode };

// "Newest" and "oldest" follow the video's date (ties keep the list order); "most viewed" follows YouTube.
const compare: Record<VideoSort, (a: SortableVideo, b: SortableVideo) => number> = {
  newest: (a, b) => b.date - a.date || b.order - a.order,
  oldest: (a, b) => a.date - b.date || a.order - b.order,
  mostViewed: (a, b) => (b.views ?? -1) - (a.views ?? -1) || b.date - a.date,
};

const SortContext = createContext<{ sort: VideoSort; setSort: (sort: VideoSort) => void }>({
  sort: "newest",
  setSort: () => {},
});

/** Holds the chosen sort for every video row on the page. */
export function VideoSortProvider({ children }: { children: React.ReactNode }) {
  const [sort, setSort] = useState<VideoSort>("newest");
  return <SortContext.Provider value={{ sort, setSort }}>{children}</SortContext.Provider>;
}

export function VideoSortControl({ label, options }: { label: string; options: Partial<Record<VideoSort, string>> }) {
  const { sort, setSort } = useContext(SortContext);
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span aria-hidden="true" className="text-sm text-muted">
        {label}
      </span>
      {(Object.keys(options) as VideoSort[]).map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={sort === value}
          onClick={() => {
            if (value === sort) return;
            // Re-sorting moves the cards, and a moved player reloads (it started over): stop the videos first.
            stopAllVideos();
            setSort(value);
          }}
          className={cn(
            "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
            sort === value ? "border-ink bg-ink text-paper" : "border-line bg-surface text-ink-2 hover:bg-paper-2",
          )}
        >
          {options[value]}
        </button>
      ))}
    </div>
  );
}

/**
 * One category's videos in a single row (`CardRow`): three at a time on large screens (two on tablets), one with a
 * peek of the next on phones, in the chosen sort.
 */
export function VideoRow({ items, labels }: { items: SortableVideo[]; labels: { previous: string; next: string } }) {
  const { sort } = useContext(SortContext);
  const sorted = useMemo(() => [...items].sort(compare[sort]), [items, sort]);
  return (
    <CardRow
      items={sorted}
      labels={labels}
      gapClassName="gap-5"
      itemClassName="w-[85%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
      // Over the middle of the 16:9 thumbnails: 9/32 of the card width down.
      arrowTopClassName="top-[calc((100cqw-1.25rem)/2*0.28125)] lg:top-[calc((100cqw-2.5rem)/3*0.28125)]"
      // A new sort reorders the row, so show it again from its first video.
      resetKey={sort}
    />
  );
}
