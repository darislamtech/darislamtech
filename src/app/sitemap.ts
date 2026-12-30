import type { MetadataRoute } from "next";
import { showEntertainment, siteConfig } from "@/config/site";
import { localePath, locales } from "@/i18n/config";
import { posts } from "@/content/posts";
import { products } from "@/content/products";
import { courses } from "@/content/courses";
import { languageAlternates } from "@/lib/seo";

// Every page in both languages, each listing its ar/en/x-default alternates. Posts and products are added
// as they are published in src/content.
const paths = [
  "",
  "/content",
  ...(showEntertainment
    ? ["/entertainment", "/entertainment/channels", "/entertainment/books", "/entertainment/playlists"]
    : []),
  "/products",
  "/learn",
  "/contribute",
  "/support",
  "/about",
  "/contact",
  "/privacy",
  ...posts.map((post) => `/content/${post.slug}`),
  ...products.map((product) => `/products/${product.slug}`),
  // Each series and its lessons with a video (a lesson without one is only «قريبًا»).
  ...courses.flatMap((course) => [
    `/learn/${course.slug}`,
    ...course.lessons.filter((lesson) => lesson.youtubeId).map((lesson) => `/learn/${course.slug}/${lesson.number}`),
  ]),
];

const absolute = (url: string) => `${siteConfig.url}${url}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absolute(localePath(locale, path)),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([language, url]) => [language, absolute(url)]),
        ),
      },
    })),
  );
}
