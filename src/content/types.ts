import type { Locale } from "@/i18n/config";

export type Localized<T = string> = Record<Locale, T>;

export type Post = {
  slug: string;
  kind: "article" | "news";
  /** ISO date, e.g. "2026-11-01" */
  date: string;
  title: Localized;
  summary: Localized;
  /** Paragraphs separated by a blank line. */
  body: Localized;
  /** Optional related YouTube video ID (the part after watch?v=). */
  youtubeId?: string;
};

export type Video = {
  youtubeId: string;
  title: Localized;
};

export type ProductStatus = "available" | "inDevelopment" | "comingSoon" | "idea";

export type Product = {
  slug: string;
  status: ProductStatus;
  name: Localized;
  summary: Localized;
  /** Paragraphs separated by a blank line. */
  description: Localized;
  url?: string;
  repoUrl?: string;
  youtubeId?: string;
  /** Install-on-phone steps, for products shipped as a PWA. */
  installSteps?: Localized<string[]>;
};

/** A step of the Learn curriculum, optionally with the topics it covers. */
export type CurriculumStep = { id: string; title: Localized; topics?: Localized<string[]> };

/** A column of a curriculum stage (e.g. Islamic knowledge, technology): its steps in order, in one or more branches. */
export type CurriculumColumn = {
  id: string;
  title: Localized;
  subtitle?: Localized;
  /** Studied side by side, each in its own order; a branch without a title shows its steps only. */
  branches: { id: string; title?: Localized; steps: CurriculumStep[] }[];
};

/** A stage of the Learn curriculum (foundation, then specialization), with its columns. */
export type CurriculumStage = { id: string; title: Localized; columns: CurriculumColumn[] };

/** Where a book is read in the browser and where it is downloaded from. */
export type BookFile = { read: string; download: string };

export type RecommendedVideo = {
  /** YouTube link (or bare video ID). The title and thumbnail are fetched from YouTube. */
  url: string;
  /** When we added it, e.g. "2026-11-06T21:30". The page sorts by YouTube's publish date; this is used when YouTube doesn't give one. */
  added: string;
};

export type RecommendedChannel = {
  /** YouTube channel link (youtube.com/@handle or youtube.com/channel/...). Name and picture are fetched from YouTube. */
  url: string;
  /** The name as written on the channel; shown only when YouTube can't be read. */
  name: string;
};

export type RecommendedBook = {
  /** A plain string keeps the same title on both language pages. */
  title: string | Localized;
  /** Shown under the title; given for Islamic books only (owner's choice). */
  author?: string | Localized;
  /** What the book covers: for search engines (the page's structured data), not shown on the card. */
  about?: Localized;
  /** Read and download links, only for books whose publisher allowed it (Zad Academy). */
  file?: Localized<BookFile>;
  /**
   * Cover image in public/, e.g. "/entertainment/books/<name>.jpg"; a localized one when each language's edition has its
   * own cover (Zad's books). Without it a plain cover with the title is drawn.
   */
  cover?: string | Localized;
};

export type RecommendedPlaylist = {
  /** YouTube playlist link (with `list=`). Title, channel and number of videos are fetched from YouTube. */
  url: string;
  /** What the series covers, shown under it and given to search engines. */
  about: Localized;
};

export type EntertainmentCategory<Item> = {
  id: string;
  title: Localized;
  /** A line under the category's heading, e.g. a publisher's permission and its terms, optionally ending in a link. */
  note?: Localized;
  noteLink?: { label: Localized; url: Localized };
  items: Item[];
};

/** One tab of the Entertainment pages. Videos, channels, books and playlists each have their own categories under it. */
export type EntertainmentGroup = {
  id: string;
  title: Localized;
  videos: EntertainmentCategory<RecommendedVideo>[];
  channels: EntertainmentCategory<RecommendedChannel>[];
  books: EntertainmentCategory<RecommendedBook>[];
  playlists: EntertainmentCategory<RecommendedPlaylist>[];
};

/** A video of a series: public on YouTube once `publishAt` has passed, when the video is scheduled. */
export type CourseVideo = { youtubeId: string; publishAt?: string };

/** A lesson of a course: open once its video is public on YouTube. */
export type CourseLesson = { number: number; title: Localized } & Partial<CourseVideo>;

/** A series of the channel on the Learn path, with its lessons in order (src/content/courses.ts). */
export type Course = {
  slug: string;
  /** The curriculum step (src/content/learn.ts) the series fills. */
  step: string;
  title: Localized;
  description: Localized;
  /** The series' introduction, shown at the top of its page once it is public. Not a lesson: no questions, no account. */
  intro?: { title: Localized } & CourseVideo;
  lessons: CourseLesson[];
  /** The lessons' videos added up, in minutes (without the introduction). Shown rounded to hours. */
  videoMinutes: number;
};
