# Commands

Package manager: npm. Node 24.

| Purpose | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` (http://localhost:3000 → the Arabic home page, or /en for English visitors) |
| Lint | `npm run lint` |
| Type check | `npx tsc --noEmit` |
| Build | `npm run build` |
| Run production build | `npm run start` |
| New migration after a schema change | `npm run db:generate` (writes SQL to `src/db/migrations`, no database needed) |
| Apply migrations to the database in `DATABASE_URL_UNPOOLED` (or `DATABASE_URL` when that isn't set) | `npm run db:migrate` (locally the Neon `dev` branch; it stops if the two URLs point at different databases; production only per `workflows/database-change.md`) |

## Environment variables
- Accounts (required for `/account`; without them the site still builds and the other pages work):
  - `DATABASE_URL`: Postgres connection string. Vercel: set by the Neon integration (store `darislamtech-db`, Frankfurt); each preview deployment gets its own Neon branch copied from production, without later migrations until they reach production. Before production holds learners' data this must change (previews branched from `dev`, or no database for previews), so unreviewed code never runs on a copy of their data and a deleted account leaves no copies (owner decision pending). Locally: the Neon `dev` branch, never production.
  - `DATABASE_URL_UNPOOLED` (optional): the direct (non-pooled) URL of the same Neon branch as `DATABASE_URL`, used only by drizzle-kit (`npm run db:migrate`; `db:generate` also checks it matches `DATABASE_URL`). Vercel's Neon integration sets it; locally it may be left out.
  - `BETTER_AUTH_URL`: `https://darislamtech.com` in Vercel production, `http://localhost:3000` locally.
  - `BETTER_AUTH_SECRET`: random, at least 32 characters; a different one locally, in preview and in production. Without it every auth call fails (the build still passes), so `/account` errors on that deployment.
  - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`: the OAuth client of the Google Cloud project owned by darislamtech@gmail.com (project `darislamtech-517519`, client «darislamtech.com»; redirect URIs `https://darislamtech.com/api/auth/callback/google`, `http://localhost:3000/api/auth/callback/google`, and `http://localhost:3107/api/auth/callback/google` for an agent's own test server, started with `BETTER_AUTH_URL=http://localhost:3107`).
  - Locally all of them go in `.env.local` (git-ignored).
- `YOUTUBE_API_KEY` (optional): YouTube Data API key for video view counts. Set in Vercel (production + preview). Locally, put it in `.env.local` (git-ignored); without it the site still builds and view counts come from the watch page or stay empty.

## Database migrations
| Migration | What it does | `dev` branch | Production |
|---|---|---|---|
| `0000_auth_tables.sql` | Better Auth tables: user, session, account, verification | applied 2026-12-12 (claude) | not applied yet |

Rollback before any real data: drop the tables of that migration. After learners exist: a new migration, never an edit or a drop.

## Verification
- No automated test suite exists yet. Verify with lint, type check and build, then check the affected pages in both Arabic (`/ar/...`, home at `/`) and English (`/en/...`), at desktop and mobile width.
- Unknown slugs under `/[lang]/content/` and `/[lang]/products/` render the 404 UI with `noindex` and a 200 status (streamed `notFound()`); that is expected.

## Deploy
Vercel (Hobby), project `darislamtech`, connected to the public repository `darislamtech/darislamtech`: every merge into `main` deploys production at https://darislamtech.com; every pull request gets a preview URL. `darislamtech.vercel.app` and `www` redirect to the domain. DNS is on Hostinger (A `@` and CNAME `www` point to Vercel). Roll back from Vercel → Deployments → Instant Rollback.
