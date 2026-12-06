import Image from "next/image";
import { Download, Eye } from "lucide-react";
import type { BookFile } from "@/content/types";
import { GeometricPattern } from "../pattern";

type BookCardProps = {
  title: string;
  author?: string;
  cover?: string;
  /** Read and download links, for a book whose publisher allowed it; with their labels. */
  file?: BookFile & { readLabel: string; downloadLabel: string };
};

/**
 * A recommended book: its cover (or a plain one drawn with the title), the title and, if given, the author. No link,
 * except read and download for a book whose publisher allowed it.
 */
export function BookCard({ title, author, cover, file }: BookCardProps) {
  return (
    <article
      data-random-pick="highlight"
      className="flex flex-col gap-3 rounded-2xl data-picked:outline-3 data-picked:outline-offset-4 data-picked:outline-tone-gold"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-line bg-surface-2 shadow-soft">
        {cover ? (
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 16vw, (min-width: 768px) 20vw, (min-width: 640px) 25vw, 40vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-primary-fill p-3 text-center text-on-primary">
            <GeometricPattern className="text-on-primary/10" />
            {/* The title is read once, from the heading below. */}
            <span aria-hidden="true" dir="auto" className="relative font-display text-sm leading-snug font-semibold sm:text-base">
              {title}
            </span>
          </div>
        )}
      </div>
      <div>
        {/* Titles and authors keep their own language, so each one takes its own direction. */}
        <h3 dir="auto" className="text-sm leading-snug font-semibold text-ink sm:text-base">
          {title}
        </h3>
        {author && (
          <p dir="auto" className="mt-1 text-xs text-muted sm:text-sm">
            {author}
          </p>
        )}
        {/* Icon buttons, side by side; on the narrowest phones they wrap onto two rows rather than spill. */}
        {file && (
          <div className="mt-2 flex flex-wrap gap-2">
            <a
              href={file.read}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${file.readLabel}: ${title}`}
              title={file.readLabel}
              className="grid size-11 place-items-center rounded-xl border border-line bg-surface text-primary transition-colors hover:border-line-strong"
            >
              <Eye aria-hidden="true" className="size-4" />
            </a>
            <a
              href={file.download}
              download
              aria-label={`${file.downloadLabel}: ${title}`}
              title={file.downloadLabel}
              className="grid size-11 place-items-center rounded-xl border border-line bg-surface text-primary transition-colors hover:border-line-strong"
            >
              <Download aria-hidden="true" className="size-4" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
