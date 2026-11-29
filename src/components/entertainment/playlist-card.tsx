import { ExternalLink, ListVideo } from "lucide-react";

type PlaylistCardProps = {
  url: string;
  title: string;
  /** "Playlist · 12 videos · channel": what YouTube tells us about it. */
  meta: string;
  about: string;
};

/** A recommended YouTube playlist: its name, what YouTube tells us about it and what it covers. Opens it on YouTube. */
export function PlaylistCard({ url, title, meta, about }: PlaylistCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-random-pick="highlight"
      className="flex h-full gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong data-picked:outline-3 data-picked:outline-offset-4 data-picked:outline-tone-gold"
    >
      <ListVideo aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-tone-rose" />
      {/* YouTube titles and channel names can be in any language, so each takes its own direction. */}
      <span className="min-w-0 flex-1">
        <span dir="auto" className="block font-semibold text-ink">
          {title}
        </span>
        <span dir="auto" className="mt-0.5 block text-sm text-muted">
          {meta}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-ink-2">{about}</span>
      </span>
      <ExternalLink aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" />
    </a>
  );
}
