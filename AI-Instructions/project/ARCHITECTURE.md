# Architecture

Next.js 16 (App Router, Cache Components, Turbopack) + React 19 + TypeScript + Tailwind CSS 4. Pages are prerendered at build time; the account, series, lesson, exam and congratulation pages stream their learner-dependent part. Learner accounts and progress: Postgres on Neon through Drizzle ORM (`pg` driver), sign-in with Google or email and password through Better Auth, emails through Resend.

## Layout
```
next.config.ts              # security headers, Content-Security-Policy (production host only), vercel.app → domain redirect
vercel.json                 # the server functions run in Frankfurt (fra1), next to the database; keep the two in the same region (owner, 2026-12-23)
drizzle.config.ts           # drizzle-kit: schema in src/db/schema, migrations in src/db/migrations, database from .env.local (DATABASE_URL_UNPOOLED, else DATABASE_URL)
SECURITY.md                 # how to report a vulnerability
public/og-image.png         # 1200×630 share image used by every page
src/
  proxy.ts                  # "/" serves the Arabic home page (rewrite to /ar) or sends English visitors to /en; "/ar" → "/" (308); other paths without a locale → the saved language (cookie `locale`: last language read, set by layout/remember-locale and the language switcher), else English for English browsers, else Arabic; skips /api
  app/
    globals.css             # design tokens (colors, fonts, shadows, animations) — the only place for raw colors
    manifest.ts             # PWA web app manifest (name, start_url / → visitor's language, icons in public/icons/)
    sitemap.ts robots.ts    # /sitemap.xml (every page × locale with alternates) and /robots.txt
    icon.svg favicon.ico apple-icon.png   # generated from the logo paths in components/brand.tsx
    global-not-found.tsx    # bilingual 404 for URLs outside /[lang] (experimental.globalNotFound)
    global-error.tsx        # bilingual error page when the [lang] layout itself fails (own <html>, no header or footer)
    api/auth/[...all]/route.ts   # every Better Auth endpoint (Google sign-in and callback, email sign-up/sign-in, email confirmation, password reset, session, sign-out, delete account)
    yt/[...path]/route.ts   # YouTube thumbnails (/yt/vi/<id>.jpg) and channel pictures (/yt/avatar/<key>.jpg) fetched from YouTube and served from the site, cached up to 30 days at the CDN (per deployment and region: each deploy starts cold)
    [lang]/                 # root layout; every page lives under /ar or /en (the Arabic home page is served at "/")
      layout.tsx            # <html lang dir data-theme>, theme and account scripts, fonts, header, footer, metadata
      page.tsx              # Home
      content/ entertainment/ products/ learn/ contribute/ support/ about/ contact/ privacy/
      account/              # the learner's account: sign-in (?next= returns to a lesson), profile (name, avatar), progress per series and in the path, sign-out, delete; noindex, not in the sitemap
        reset-password/     # a new password from the emailed link (?token=); noindex
      learn/[course]/       # a series: grading note, lessons with their state for the visitor, exam card
        [lesson]/           # a lesson: video, its 3 questions (answered once) or the result, next lesson
        exam/               # the final exam: rules, start, the exam in progress, the last result; noindex
      dashboard/            # the owner's numbers about learners (totals only); anyone else gets the 404 page; noindex, linked from the owner's account page
      congrats/[code]/      # a passed series' congratulation, by its random code; public, noindex
      content/[slug]/ products/[slug]/   # detail pages; generateStaticParams from src/content
      entertainment/channels/ entertainment/books/ entertainment/playlists/   # Entertainment: channel, book and playlist recommendations; videos stay at /entertainment, opening on the «الكل» tab (all videos mixed, shuffled per visit; /entertainment/dartube redirects there)
      not-found.tsx
      error.tsx             # a page that fails on the server (the database down, say): inside the layout, in the page's language, with "try again"; texts through components/layout/error-text.tsx
  components/               # root: only shared building blocks used across pages — ui.tsx (primitives), page-blocks.tsx, icons.tsx, pattern.tsx, brand.tsx (logo), tabs.tsx, copy-button.tsx, share-button.tsx (a button and its window for sharing a page). Everything else lives in a feature folder:
    layout/                 # the site shell: site-header (+ header-shell, account-link (sign-in button, or who is signed in), remembered-account and account-script (that name and picture kept in the browser, shown before the server answers), mobile-menu, nav data, nav-link, language-switcher), site-footer, install-prompt (mobile install card), remember-locale (saves the language of the page being read)
    theme/                  # light/dark theme: colors.ts (theme-color values), theme-script (applied before paint), theme-toggle
    video/                  # youtube-player.tsx (the one YouTube iframe), video-card.tsx (thumbnail → player, one at a time), youtube-embed.tsx (a video shown in place), playback.ts (where each video stopped this visit; stopAllVideos)
    content/                # post-card.tsx
    products/               # product-status.ts (status order and colors)
    home/                   # the home page sections, one file each (home-hero, offer-section + bento-card, latest-posts, mission-section, channel-section) + hero-visual; app/[lang]/page.tsx assembles them and adds the site JSON-LD
    about/                  # roadmap-section.tsx: «أين نحن الآن», the project phases with the current one (CURRENT_PHASE)
    entertainment/          # shared layout of the four Entertainment pages (hero, links between them, then group tabs; a tab may have its own content, like the videos page's «الكل») + channel, book (with read/download for a permitted book) and playlist cards; card-row.tsx: the one-row-per-category carousel shared by the videos and the books; video-rows.tsx: the videos sort buttons and their sorted row; random-pick.tsx: the «اختر لي...» random pick button; shuffled-grid.tsx: the «الكل» tab's grid, shuffled in the browser
    account/                # account-panel.tsx (server: reads the learner, shows sign-in or profile and progress) + client parts: sign-in-panel (Google, email sign-in/sign-up/forgot), reset-password-form, profile-editor, avatar (the SVG pictures), sign-out-button, delete-account (confirm, then sign out and in again when the session is over a day old)
    dashboard/              # the owner's dashboard (server): stat-tiles, course-stats (a series' totals and lessons), hard-questions
    learn/                  # lesson-list, course-progress-card, progress-bar, study-time (server); lesson-quiz, exam-runner, start-exam-button, congrats-share (client)
  content/                  # site content as typed data (posts, videos, entertainment + zad-books.ts, products, the Learn curriculum in learn.ts) + types.ts
  i18n/
    config.ts               # locales, direction, language cookie, localePath() (Arabic home → "/")
    dictionaries.ts         # getLocale() / getDictionary() via next/root-params
    dictionaries/ar.json    # UI text — source of truth for the shape
    dictionaries/en.json    # must match ar.json's shape (type-checked)
  db/                       # the site's database
    index.ts                # the one Postgres connection (`db`, Drizzle over a small `pg` pool); server only
    ssl.ts                  # the database URL with sslmode=verify-full (also used by drizzle.config.ts; scripts/seed-questions.mjs has a copy)
    schema/                 # tables, one file per feature (auth.ts: Better Auth's user, session, account, verification, plus the user's avatar; learning.ts: question, lesson_submission, exam_attempt, series_completion), re-exported by index.ts
    migrations/             # SQL migration files generated by `npm run db:generate` (+ drizzle-kit's meta/); never edit one that was applied
  config/site.ts            # site URL, project email, Dar's and the founder's accounts, support links; showEntertainment (the hidden Entertainment section's switch)
  lib/cn.ts                 # clsx + tailwind-merge
  lib/auth.ts               # Better Auth setup (server only): Google, email and password (confirmation, password and "you already have an account" emails); pictures/IP/user agent dropped, provider tokens not stored, unconfirmed sign-ups cleared after a day, delete account on
  lib/email.ts              # sendEmail() through Resend's API; actionEmail(): the Arabic + English email with one button (printed to the log locally without a key)
  lib/learning/             # grading.ts (weights, pass mark, points), course.ts (published lessons), progress.ts (a learner's state in a series, server only), questions.ts (questions without answers, results, the congratulation; server only), stats.ts (the dashboard's totals, server only), actions.ts (server actions: send lesson answers, start/save/send the exam, update the profile)
  lib/text.tsx              # fill()/fillNode(): {placeholders} in dictionary strings; formatNumber()
  lib/auth-client.ts        # Better Auth in the browser: sign-in (social and email), sign-up, password reset, sign-out, delete account, and who is signed in for the header
  lib/current-user.ts       # getCurrentUser(): the signed-in learner's id, name, email and avatar from the session, and whether they are the owner (server only, cached per request; the one way pages read the learner)
  lib/owner.ts              # who the owner is: OWNER_EMAILS (environment variable), confirmed emails only
  lib/names.ts              # cleanName() (the profile editor's rule, 1 to 60 characters), newAccountName() (a new account's name, cut or replaced, never refused)
  lib/locale-cookie.ts      # rememberLocale(): writes the language cookie in the browser
  lib/entertainment-videos.ts   # resolveVideo()/resolveVideos(): one recommended video (or many, a few at a time) → title, channel, thumbnail, views, publish date; the topics meta description and the CollectionPage/VideoObject JSON-LD (videos page)
  lib/share-links.ts        # shareLinks(): each platform's share link for a page (series page and congratulation)
  lib/shuffle.ts            # shuffled(): random order (browser only, or after connection() on the server)
  lib/seo.ts                # pageMetadata(): canonical, ar/en/x-default alternates, Open Graph/X card for every page
  lib/youtube-image.ts      # youtubeImage(): a YouTube thumbnail or channel picture URL → its /yt/ path; youtubeImageSource(): the reverse, for the route
  lib/youtube.ts            # link → video id; title via YouTube oEmbed ("use cache", cacheLife days), hqdefault thumbnail; channel name and picture, playlist video count, and video views and publish date (getYouTubeDetails) via the YouTube Data API when `YOUTUBE_API_KEY` is set (Vercel env), else YouTube's public pages (which can refuse servers, or send visitors in Germany, where our functions run, to a consent page); an unread channel or playlist is tried again after an hour
```

## Data flow
- Locale comes from the `[lang]` root param (`next/root-params`), never from props drilled through components.
- UI strings come from the dictionaries; content entries carry both languages as `{ ar, en }`.
- Client components are limited to interactivity: header scroll state, mobile menu, nav active state, language switcher, remembering the page's language, theme script and toggle, tabs, video player, videos sort and carousel, random pick, «الكل» shuffle, copy button, install prompt (mobile install card), the account page's sign-in panel, password reset, profile editor, sign-out and delete buttons, the lesson questions, the exam (timer, saving answers), the start-exam button and the congratulation's sharing and picture, and the local date/time of a lesson or a retake.
- The learner is read on the server only, through `getCurrentUser()` behind a `<Suspense>` boundary; the browser never sends who it is.

## Cache Components constraints
- Dynamic routes must return at least one param from `generateStaticParams`; empty content lists return a placeholder slug that renders `notFound()`.
- `dynamicParams` segment config is not allowed.
- No `new Date()` / request-time APIs in server components without caching.
