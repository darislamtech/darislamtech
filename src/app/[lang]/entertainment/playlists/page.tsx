import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { entertainmentGroups } from "@/content/entertainment";
import { EntertainmentShell } from "@/components/entertainment/entertainment-shell";
import { PlaylistCard } from "@/components/entertainment/playlist-card";
import { RandomPick } from "@/components/entertainment/random-pick";
import { getYouTubePlaylist, getYouTubePlaylistId } from "@/lib/youtube";

const PATH = "/entertainment/playlists";
const filledCategories = entertainmentGroups.flatMap((group) => group.playlists.filter((category) => category.items.length > 0));

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.entertainment;
  // Search results name the topics the playlists cover.
  const topics = filledCategories.map((category) => category.title[locale]);
  const separator = locale === "ar" ? "، " : ", ";
  return pageMetadata({
    locale,
    dict,
    path: PATH,
    title: `${t.sections.playlists} – ${dict.nav.entertainment}`,
    description:
      topics.length > 0 ? `${t.playlists.description} ${t.playlists.featured} ${topics.join(separator)}.` : t.playlists.description,
  });
}

export default async function EntertainmentPlaylistsPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.entertainment;

  // Resolve every playlist (name, channel and number of videos from YouTube, cached) up front; one YouTube reports as
  // missing is dropped, and a link without a playlist is ignored.
  const groups = await Promise.all(
    entertainmentGroups.map(async (group) => ({
      id: group.id,
      label: group.title[locale],
      categories: await Promise.all(
        group.playlists.map(async (category) => {
          const playlists = await Promise.all(
            category.items.map(async (item) => {
              const list = getYouTubePlaylistId(item.url);
              const youtube = list ? await getYouTubePlaylist(list) : null;
              return list && youtube ? [{ list, about: item.about[locale], ...youtube }] : [];
            }),
          );
          return { id: category.id, title: category.title[locale], playlists: playlists.flat() };
        }),
      ),
    })),
  );

  const url = (list: string) => `https://www.youtube.com/playlist?list=${list}`;
  const meta = (playlist: { videos: number | null; channel: string | null }) =>
    [t.playlists.series, playlist.videos !== null && playlist.videos > 1 && `${playlist.videos} ${t.playlists.videos}`, playlist.channel].filter(Boolean).join(" · ");

  // Structured data for search engines: this page is a list of these series, each with what it covers and its link.
  const listed = groups.flatMap((group) => group.categories.flatMap((category) => category.playlists));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${t.sections.playlists} – ${dict.nav.entertainment}`,
    url: `${siteConfig.url}${localePath(locale, PATH)}`,
    inLanguage: locale,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: listed.map((playlist, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWorkSeries",
          name: playlist.title ?? t.playlists.series,
          description: playlist.about,
          url: url(playlist.list),
          ...(playlist.channel && { author: { "@type": "Organization", name: playlist.channel } }),
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <EntertainmentShell
        locale={locale}
        dict={dict}
        current="playlists"
        description={t.playlists.description}
        groups={groups.map((group) => ({
          ...group,
          categories: group.categories
            .filter((category) => category.playlists.length > 0)
            .map(({ id, title, playlists }) => ({
              id,
              title,
              items: playlists.map((playlist) => ({
                key: playlist.list,
                node: (
                  <PlaylistCard
                    url={url(playlist.list)}
                    title={playlist.title ?? t.playlists.series}
                    meta={meta(playlist)}
                    about={playlist.about}
                  />
                ),
              })),
            })),
        }))}
        empty={t.playlists.empty}
        toolbar={<RandomPick label={t.random.playlists} />}
        gridClassName="grid-cols-1 lg:grid-cols-2"
      />
    </>
  );
}
