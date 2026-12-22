import { cacheLife } from "next/cache";
import { youtubeImage } from "./youtube-image";

// A YouTube request that hangs gives up after this and falls back like any other failure, so the build never stalls.
const FETCH_TIMEOUT_MS = 10_000;

/**
 * The first item the YouTube Data API gives for a request, or null when it has none or can't be asked. Needs
 * YOUTUBE_API_KEY (a Vercel environment variable, restricted to this API), which never leaves the server. Asked before
 * YouTube's own pages, which can refuse servers, or send a visitor from Germany, where the site's functions run, to a
 * cookie-consent page instead.
 */
async function youtubeApi<Item>(resource: string, params: Record<string, string>): Promise<Item | null> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return null;
  try {
    // The key goes in a header, never the URL: Next stores fetch URLs in its Data Cache. The callers cache the result
    // with "use cache", so this fetch itself is not.
    const response = await fetch(`https://www.googleapis.com/youtube/v3/${resource}?${new URLSearchParams(params)}`, {
      headers: { "X-goog-api-key": key },
      cache: "no-store",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) {
      // Status only (bad key, quota, API disabled), so the Vercel logs explain what is missing on the pages.
      console.warn(`YouTube Data API returned ${response.status} for ${resource}`);
      return null;
    }
    return ((await response.json()) as { items?: Item[] }).items?.[0] ?? null;
  } catch {
    return null;
  }
}

/** Inside "use cache": keeps a full answer for a day, and one YouTube didn't give in full for an hour, then asks again. */
function keepFor(complete: boolean) {
  if (complete) cacheLife("days");
  else cacheLife("hours");
}

export type YouTubeVideo = {
  id: string;
  title: string | null;
  thumbnail: string;
  /** The channel that published it. */
  channel: string | null;
};

/** Extracts the video ID from a YouTube link (watch, youtu.be, shorts, embed, live) or returns a bare ID as is. */
export function getYouTubeId(input: string): string | null {
  const value = input.trim();
  const valid = (id: string | null | undefined) => (id && /^[\w-]{11}$/.test(id) ? id : null);
  if (valid(value)) return value;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www\.|m\.|music\.)/, "");
    if (host === "youtu.be") return valid(url.pathname.slice(1));
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const fromQuery = url.searchParams.get("v");
      if (fromQuery) return valid(fromQuery);
      return valid(url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1]);
    }
  } catch {
    // Not a URL.
  }
  return null;
}

/**
 * Title, channel name and thumbnail of a YouTube video, from YouTube's public oEmbed endpoint (no API key).
 * Cached so the request happens when the page is built, not on every visit. A video YouTube reports as missing,
 * private or not embeddable returns null and is dropped; if YouTube is unreachable the video still shows with its
 * thumbnail and a generic label.
 */
export async function getYouTubeVideo(input: string): Promise<YouTubeVideo | null> {
  "use cache";
  cacheLife("days");

  const id = getYouTubeId(input);
  if (!id) return null;
  const thumbnail = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  try {
    const watchUrl = `https://www.youtube.com/watch?v=${id}`;
    const response = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(watchUrl)}`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if ([400, 401, 403, 404].includes(response.status)) return null;
    if (!response.ok) return { id, title: null, thumbnail, channel: null };
    const data = (await response.json()) as { title?: string; author_name?: string };
    return { id, title: data.title ?? null, thumbnail, channel: data.author_name ?? null };
  } catch {
    return { id, title: null, thumbnail, channel: null };
  }
}

/** The playlist ID in a YouTube link (`list=`), or null. */
export function getYouTubePlaylistId(input: string): string | null {
  try {
    const id = new URL(input.trim()).searchParams.get("list");
    return id && /^[\w-]{10,}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export type YouTubePlaylist = { title: string | null; channel: string | null; videos: number | null };

/**
 * Title, channel and number of videos of a YouTube playlist (a series): the title and channel from oEmbed like a
 * video, the count from the YouTube Data API or else the public playlist page (null if YouTube refuses it). Null when
 * YouTube says the playlist is missing or private. Cached for a day, or an hour when something couldn't be read.
 */
export async function getYouTubePlaylist(id: string): Promise<YouTubePlaylist | null> {
  "use cache";
  const playlist = await readPlaylist(id);
  keepFor(!playlist || (playlist.title !== null && playlist.videos !== null));
  return playlist;
}

async function readPlaylist(id: string): Promise<YouTubePlaylist | null> {
  try {
    const listUrl = `https://www.youtube.com/playlist?list=${id}`;
    const response = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(listUrl)}`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if ([400, 401, 403, 404].includes(response.status)) return null;
    const videos = await getPlaylistVideoCount(id, listUrl);
    if (!response.ok) return { title: null, channel: null, videos };
    const data = (await response.json()) as { title?: string; author_name?: string };
    return { title: data.title ?? null, channel: data.author_name ?? null, videos };
  } catch {
    return { title: null, channel: null, videos: null };
  }
}

async function getPlaylistVideoCount(id: string, listUrl: string): Promise<number | null> {
  const playlist = await youtubeApi<{ contentDetails?: { itemCount?: number } }>("playlists", { part: "contentDetails", id });
  if (playlist?.contentDetails?.itemCount !== undefined) return playlist.contentDetails.itemCount;

  try {
    const response = await fetch(listUrl, { headers: { "Accept-Language": "en" }, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if (!response.ok) return null;
    const count = (await response.text()).match(/"stats":\[\{"runs":\[\{"text":"(\d+)(?: video"|"\},\{"text":" videos?")/)?.[1];
    return count ? Number(count) : null;
  } catch {
    return null;
  }
}

export type YouTubeVideoDetails = {
  views: number | null;
  /** ISO date-time YouTube published the video. */
  published: string | null;
};

/**
 * View count and publish date of a YouTube video: views for the "most viewed" sort, the date for the VideoObject
 * structured data. (The video's own description is never read: the page doesn't show it, and it is other people's
 * text.) They come from the YouTube Data API; without its key, from the public watch page, which YouTube may refuse to
 * servers. Cached like the title; each is null when it can't be read (such videos sort last and get no structured data).
 */
export async function getYouTubeDetails(id: string): Promise<YouTubeVideoDetails> {
  "use cache";
  cacheLife("days");

  const unread = { views: null, published: null };
  try {
    const video = await youtubeApi<{ snippet?: { publishedAt?: string }; statistics?: { viewCount?: string } }>("videos", {
      part: "snippet,statistics",
      id,
    });
    if (video) {
      return {
        views: video.statistics?.viewCount ? Number(video.statistics.viewCount) : null,
        published: video.snippet?.publishedAt ?? null,
      };
    }
    const response = await fetch(`https://www.youtube.com/watch?v=${id}`, {
      headers: { "Accept-Language": "en" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) return unread;
    const html = await response.text();
    const views = html.match(/"viewCount":"(\d+)"/)?.[1];
    return {
      views: views ? Number(views) : null,
      published: html.match(/"publishDate":"([^"]+)"/)?.[1] ?? null,
    };
  } catch {
    return unread;
  }
}

export type YouTubeChannel = { url: string; name: string | null; avatar: string | null };

/** Normalizes a YouTube channel link (youtube.com/@handle, /channel/..., /c/..., /user/...) or returns null. */
export function getYouTubeChannelUrl(input: string): string | null {
  try {
    const url = new URL(input.trim());
    if (url.hostname.replace(/^(www\.|m\.)/, "") !== "youtube.com") return null;
    // The whole first segment: handles can be Arabic or other non-Latin letters (percent-encoded in the pathname).
    const path = url.pathname.match(/^\/(@[^/]+|channel\/[\w-]+|c\/[^/]+|user\/[^/]+)/)?.[1];
    return path ? `https://www.youtube.com/${path}` : null;
  } catch {
    return null;
  }
}

const decodeEntities = (text: string) =>
  text
    .replace(/&#x([\da-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

/** How the YouTube Data API asks for the channel behind a normalized link; it can't look up the old /c/ links (and has no answer for some Arabic handles). */
function channelLookup(url: string): Record<string, string> | null {
  const [kind, name] = decodeURIComponent(new URL(url).pathname).slice(1).split("/");
  if (kind.startsWith("@")) return { forHandle: kind };
  if (kind === "channel") return { id: name };
  if (kind === "user") return { forUsername: name };
  return null;
}

// Without the invisible direction marks some channels put around their name.
const cleanName = (name: string) => name.replace(/[\u200e\u200f\u202a-\u202e]/g, "").trim() || null;

/**
 * Name and picture of a YouTube channel, from the YouTube Data API or else the Open Graph tags of its public page.
 * Always requested in Arabic, so a channel that sets an English name for English viewers keeps its own name on both
 * language pages. A channel whose page says it is missing or unavailable returns null and is dropped; if it can't be
 * read, name and avatar are null and the card falls back to the name written in src/content. Cached for a day, or an
 * hour when it couldn't be read.
 */
export async function getYouTubeChannel(input: string): Promise<YouTubeChannel | null> {
  "use cache";
  const url = getYouTubeChannelUrl(input);
  const channel = url ? await readChannel(url) : null;
  keepFor(!channel || (channel.name !== null && channel.avatar !== null));
  return channel;
}

async function readChannel(url: string): Promise<YouTubeChannel | null> {
  try {
    const lookup = channelLookup(url);
    const found =
      lookup &&
      (await youtubeApi<{
        snippet?: { title?: string; localized?: { title?: string }; thumbnails?: { medium?: { url?: string } } };
      }>("channels", { part: "snippet", hl: "ar", ...lookup }));
    if (found?.snippet) {
      const { title, localized, thumbnails } = found.snippet;
      // The API gives the pictures on a second address of the same picture server.
      const avatar = thumbnails?.medium?.url?.replace("https://yt3.ggpht.com/", "https://yt3.googleusercontent.com/");
      return {
        url,
        name: cleanName(localized?.title ?? title ?? ""),
        avatar: avatar && youtubeImage(avatar) ? avatar : null,
      };
    }

    const response = await fetch(url, { headers: { "Accept-Language": "ar" }, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if (response.status === 404) return null;
    if (!response.ok) return { url, name: null, avatar: null };
    const html = await response.text();
    // A terminated or unavailable channel still answers 200, with an error alert instead of the channel.
    if (/"alertRenderer":\{"type":"ERROR"/.test(html)) return null;
    const meta = (property: string) => {
      const value = html.match(new RegExp(`<meta property="og:${property}" content="([^"]*)"`))?.[1];
      return value ? cleanName(decodeEntities(value)) : null;
    };
    const avatar = meta("image");
    return {
      url,
      name: meta("title"),
      // Only a picture address the site can serve (src/lib/youtube-image.ts); any other shows the YouTube icon.
      avatar: avatar && youtubeImage(avatar) ? avatar : null,
    };
  } catch {
    return { url, name: null, avatar: null };
  }
}
