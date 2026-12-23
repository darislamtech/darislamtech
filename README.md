# دار الإسلام والتقنية | Dar Islam & Technology

> علمٌ نافع، وتقنيةٌ تصنع الأثر.

موقع دار الإسلام والتقنية: مبادرة تعليمية ودعوية مجانية ومفتوحة المصدر، تجمع العلم الشرعي والدعوة والتقنية. الموقع عربي (افتراضي) وإنجليزي.

The Dar Islam & Technology website — a free, open-source educational and da'wah initiative that brings together Islamic knowledge, da'wah and technology. Arabic (default) and English.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- Postgres ([Drizzle ORM](https://orm.drizzle.team)) and [Better Auth](https://better-auth.com) for the optional learner accounts

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000 → the Arabic home page, or /en for English visitors
npm run build    # production build
npm run lint
```

`npm run dev` works without any environment variables, except the learner accounts, which need a database and keys. A production build also needs `BETTER_AUTH_SECRET` for the series and lesson pages ([`COMMANDS.md`](AI-Instructions/project/COMMANDS.md)).

## Structure

```
src/
  app/[lang]/          # every page lives under /ar or /en (the Arabic home page is served at /)
    page.tsx           # Home
    content/           # Articles, news, featured videos (+ [slug] detail)
    entertainment/     # Recommendations: videos, channels/, books/, playlists/ (groups → categories → items); the videos page opens on «الكل» (all videos, shuffled)
    products/          # Product cards (+ [slug] detail)
    learn/             # The curriculum map, and each series: its lessons, their questions and the final exam
    account/           # The learner's optional account: sign-in, profile, progress
    congrats/          # The congratulation page of a passed series, by its random link
    contribute/ support/ about/ contact/
  app/globals.css      # design tokens: colors of both themes, fonts, shadows
  content/             # site content as typed data — edit these to publish
  i18n/dictionaries/   # UI text: ar.json (source of truth) and en.json
  config/site.ts       # email and social accounts
  db/                  # the database: schema and migrations
  lib/                 # helpers: sign-in, grading, YouTube, SEO
  proxy.ts             # / shows the Arabic home page or sends English visitors to /en; /ar → /; other paths without a language → the visitor's language
docs/                  # site documentation (Arabic), current state only
```

## Documentation

How the site works today — its pages, adding content (articles, videos, products, entertainment videos), design, languages, SEO and the PWA — is documented in Arabic in [`docs/`](docs/README.md). Every change to the site updates the affected doc in the same change.

## License

The code is released under the [MIT License](LICENSE).

The license covers the code only. The name «دار الإسلام والتقنية» / "Dar Islam & Technology" and its logo are not licensed for reuse: forks must not present themselves as Dar Islam & Technology. Site content (articles, videos, Islamic texts) is not covered by the code license.

الترخيص MIT يغطي الكود فقط. اسم «دار الإسلام والتقنية» وشعارها غير مرخَّصين لإعادة الاستخدام، ولا يجوز لأي نسخة معدّلة أن تقدّم نفسها باسم الدار. محتوى الموقع (المقالات والفيديوهات والنصوص الشرعية) لا يدخل في ترخيص الكود.
