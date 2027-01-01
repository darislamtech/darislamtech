# Project — Dar Islam & Technology website

## Purpose
Public website of **دار الإسلام والتقنية | Dar Islam & Technology**, a free, open-source educational and da'wah initiative. Tagline: «علمٌ نافع، وتقنيةٌ تصنع الأثر.»
It aims to prepare scholars and callers with da'wah projects of their own, and programmers and technologists who build tech projects that serve Islam. It offers Islamic knowledge and da'wah first, then technology, plus cultural, awareness and beneficial entertainment content, and free, open-source digital products.

## Users
- Visitors (Arabic first, English second): young Muslims, students of Islamic knowledge, programmers and technologists, and anyone interested.
- Contributors (developers, designers, translators, testers, qualified Islamic reviewers) — through the GitHub repository `darislamtech/darislamtech`.

## Priorities
1. Truthfulness: never present a product, course, link or account as live before it is.
2. Arabic-first, correct RTL, equal-quality English.
3. Accessibility and performance.
4. Simple to maintain by one owner; content changes through pull requests.

## Current state
- Website v1 in the "Build" phase («بناء», shown on the About page: `CURRENT_PHASE` in `components/about/roadmap-section.tsx`), live at https://darislamtech.com (Vercel). Sections: Home, Content, Products, Learn (under construction), Contribute, Support, About, Contact, and a Privacy page linked from the footer. Installable as a PWA.
- Entertainment is hidden (owner, 2026-12-30: `showEntertainment` in `src/config/site.ts`; how to show it again: `docs/pages.md`). It lists 61 recommended videos (27 Islamic, 34 tech), 37 YouTube channels (ours listed in both groups), 42 books (28 of them Zad Academy's series) and 10 playlists. Learn shows the curriculum map; its first series, Aqeedah (33 lessons), has its introduction and all its lessons scheduled, one a day from 26 December 2026 to 1 January 2027 (lessons 1 to 7), then four a day at 8:00, 12:00, 16:00 and 20:00 Riyadh time until 8 January 2027 (owner, 2027-01-01). Its second, Tarbiyah (42 lessons in four units), follows: its introduction on 9 January 2027 at 7:30 Riyadh time, then four lessons a day at the same times from 9 January, the last two on 19 January (owner, 2027-01-01). Products lists four: Dar Al-Adhkar (available, https://darazkar.vercel.app/), Dar Al-Quran, Dar Al-Dirasa and Dar Al-Shubuhat (ideas). No articles yet; Content has one video, the platform introduction (a Short on our channel).
- Learner accounts (optional; Google, or email and password) are live, with the lesson questions, the final exam and the congratulation pages, in a Postgres database on Neon; the header links to `/account`. The path certificate comes later (Notion: «نظام الأسئلة والامتحان والشهادات»).
- The logo is the owner's image (approved). The palette is approved by the owner for now; the fonts are not final yet.
- Name (approved by the owner): «دار الإسلام والتقنية» / "Dar Islam & Technology".
  - Logo lockup: `brand.short` («دار» / "Dar") over `brand.descriptor` («الإسلام والتقنية» / "Islam & Technology"); prose uses the full `brand.name`.
  - Accounts: `darislamtech` on YouTube, Facebook, Instagram, TikTok, GitHub, LinkedIn, Telegram, X and Qabilah; email `darislamtech@gmail.com`. Full list with links: `docs/accounts.md`. The site shows all of them (`src/config/site.ts`).
- Repository: `darislamtech/darislamtech` (public) in the GitHub organization `darislamtech` (owner: `marwan7egazy`). Code license: MIT; the name and logo are not licensed for reuse.
- Domain: `darislamtech.com` (owned). Hosting: Vercel Hobby (free; works because the organization repository is public).

## Task tracker
Notion workspace of the owner: page **tech & ai** (`https://app.notion.com/p/88dc94450f9b4872b5587a95c6916d31`), section «دار الإسلام والتقنية», and its database **مهام العمل دار الإسلام والتقنية — التأسيس والإطلاق**. The section also holds the owner's notes, the pre-launch checklist, the policies page and «ارشيف» (name, accounts, decisions and vision). Page-by-page descriptions of the site live in `docs/pages.md`, not in Notion. Working language: Arabic.
