import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { entertainmentGroups } from "@/content/entertainment";
import { zadBooks } from "@/content/zad-books";
import type { Localized } from "@/content/types";
import { BookCard } from "@/components/entertainment/book-card";
import { CardRow } from "@/components/entertainment/card-row";
import { EntertainmentShell } from "@/components/entertainment/entertainment-shell";
import { RandomPick } from "@/components/entertainment/random-pick";

const PATH = "/entertainment/books";
const allBooks = entertainmentGroups.flatMap((group) => group.books.flatMap((category) => category.items));

// A plain string is the same on both language pages; a localized one (Zad's books) follows the page.
const inLocale = (value: string | Localized, locale: Locale) => (typeof value === "string" ? value : value[locale]);

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.entertainment;
  // Search results show the titles of the first books, since people search for them by name; Zad's series by its own
  // name, once, not its 28 subject-and-level titles.
  const featured = entertainmentGroups.flatMap((group) =>
    group.books.flatMap((category) =>
      category === zadBooks ? [category.title[locale]] : category.items.map((book) => inLocale(book.title, locale)),
    ),
  );
  const titles = featured.slice(0, 6);
  const separator = locale === "ar" ? "، " : ", ";
  const more = featured.length > titles.length ? "…" : ".";
  return pageMetadata({
    locale,
    dict,
    path: PATH,
    title: `${t.sections.books} – ${dict.nav.entertainment}`,
    description: titles.length > 0 ? `${t.books.description} ${t.books.featured} ${titles.join(separator)}${more}` : t.books.description,
  });
}

export default async function EntertainmentBooksPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.entertainment;

  const groups = entertainmentGroups.map((group) => ({
    id: group.id,
    label: group.title[locale],
    categories: group.books.map((category) => {
      const items = category.items.map((book) => {
        const title = inLocale(book.title, locale);
        return {
          key: title,
          node: (
            <BookCard
              title={title}
              author={book.author && inLocale(book.author, locale)}
              cover={book.cover && inLocale(book.cover, locale)}
              file={book.file && { ...book.file[locale], readLabel: t.books.read, downloadLabel: t.books.download }}
            />
          ),
        };
      });
      return {
        id: category.id,
        title: category.title[locale],
        note: category.note?.[locale],
        noteLink: category.noteLink && { label: category.noteLink.label[locale], href: category.noteLink.url[locale] },
        items,
        // One row per category, scrolled sideways like the videos (owner's choice): six at a time on large screens,
        // two and a half on phones.
        content: (
          <CardRow
            items={items}
            labels={{ previous: t.previous, next: t.next }}
            gapClassName="gap-3 sm:gap-5"
            itemClassName="w-[40%] sm:w-[calc((100%-3.75rem)/4)] md:w-[calc((100%-5rem)/5)] lg:w-[calc((100%-6.25rem)/6)]"
            // Over the middle of the 2:3 covers: three quarters of the card width down.
            arrowTopClassName="top-[calc((100cqw-3.75rem)/4*0.75)] md:top-[calc((100cqw-5rem)/5*0.75)] lg:top-[calc((100cqw-6.25rem)/6*0.75)]"
          />
        ),
      };
    }),
  }));

  // Structured data for search engines: this page is a list of these books, with their authors, covers, what they
  // cover and where they are read.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${t.sections.books} – ${dict.nav.entertainment}`,
    url: `${siteConfig.url}${localePath(locale, PATH)}`,
    inLanguage: locale,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: allBooks.map((book, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Book",
          name: inLocale(book.title, locale),
          // Zad's books are by an academy, the others by a person.
          ...(book.author && {
            author: { "@type": typeof book.author === "string" ? "Person" : "Organization", name: inLocale(book.author, locale) },
          }),
          ...(book.about && { description: book.about[locale] }),
          ...(book.file && { url: book.file[locale].read }),
          ...(book.cover && { image: `${siteConfig.url}${inLocale(book.cover, locale)}` }),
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
        current="books"
        description={t.books.description}
        groups={groups}
        empty={t.books.empty}
        toolbar={<RandomPick label={t.random.books} />}
      />
    </>
  );
}
