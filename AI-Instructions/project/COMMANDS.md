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
| Load a series' questions into the database (from the studio's quiz file, never committed here) | `npm run db:seed-questions -- <series> <path to quiz json>` (e.g. `aqeedah` and `../استوديو الفيديوهات/src/zad/quiz/aqeedah.json`; updates by key, prints counts only; uses `.env.local`, so locally the Neon `dev` branch) |
| Apply migrations to the database in `DATABASE_URL_UNPOOLED` (or `DATABASE_URL` when that isn't set) | `npm run db:migrate` (locally the Neon `dev` branch; it stops if the two URLs point at different databases; production only per `workflows/database-change.md`) |

## Environment variables
- Accounts (required for `/account`; without them the site still builds and the other pages work, but the series, lesson and exam pages of a production build also need `BETTER_AUTH_SECRET`):
  - `DATABASE_URL`: Postgres connection string. Vercel: set by the Neon integration (store `darislamtech-db`, Frankfurt, Neon project `sparkling-mud-12029041`), **production only**. Preview deployments have no database (connection changed to Production only on 2026-12-13 by claude, under the owner's «اعمل انت كل حاجه»; before that previews used the production branch itself): unreviewed code never touches learners' data, and `/account` errors on previews, where Google sign-in can't work anyway. Neon keeps 6 hours of history (free plan), which is the "backups for a short time" on the privacy page. Neon's Data API is off; Neon's own Managed Better Auth is on but unused (its `neon_auth` schema is not ours). Locally: the Neon `dev` branch, never production.
  - `DATABASE_URL_UNPOOLED` (optional): the direct (non-pooled) URL of the same Neon branch as `DATABASE_URL`, used only by drizzle-kit (`npm run db:migrate`; `db:generate` also checks it matches `DATABASE_URL`). Vercel's Neon integration sets it; locally it may be left out.
  - `BETTER_AUTH_URL`: `https://darislamtech.com` in Vercel production (set 2026-12-13, claude), `http://localhost:3000` locally.
  - `BETTER_AUTH_SECRET`: random, at least 32 characters; a different one locally and in production (Vercel production: set 2026-12-13 by the owner, production only). Without it every auth call fails (the build still passes), so `/account` errors on that deployment.
  - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`: the OAuth client of the Google Cloud project owned by darislamtech@gmail.com (project `darislamtech-517519`, client «darislamtech.com»; redirect URIs `https://darislamtech.com/api/auth/callback/google`, `http://localhost:3000/api/auth/callback/google`, and `http://localhost:3107/api/auth/callback/google` for an agent's own test server, started with `BETTER_AUTH_URL=http://localhost:3107`).
  - Vercel production: `GOOGLE_CLIENT_ID` set 2026-12-13 (claude); `GOOGLE_CLIENT_SECRET` set 2026-12-13 by the owner, production only. Both secrets are the readable "Config" kind; Vercel's API only turns a variable into "Secret" when its value is sent again, so the owner can re-add them as Secret from the dashboard. The client has one secret, created 2026-12-13 (ends `8gtM`); the 2026-12-12 one leaked into an agent's context and was disabled and deleted the same day.
  - Facebook sign-in was removed (owner, 2026-12-24). `FACEBOOK_CLIENT_ID` and `FACEBOOK_CLIENT_SECRET` are deleted from Vercel with it; the unpublished Meta app «دار الإسلام والتقنية» (App ID `1816952429389722`) is no longer used.
  - `RESEND_API_KEY`: Resend API key for the confirmation, password and "you already have an account" emails, sent from `EMAIL_FROM` (optional; default «دار الإسلام والتقنية <no-reply@darislamtech.com>», so darislamtech.com must be verified in Resend with its DNS records). Vercel production: set 2026-12-22 by the Resend integration (resource `darislamtech-email`, free plan: 3,000 emails a month, 100 a day; connected to production only, with the owner's approval; it also adds `RESEND_EMAIL_DOMAIN`, which the code doesn't use). The domain was verified the same day, with open and click tracking off. A deployment fails at once with "integration resources failed to provision" while that resource isn't «Available». Locally without it the emails are printed to the dev server's log; in production sending fails without it, so email sign-up can't finish.
  - `OWNER_EMAILS` (optional): the owner's account emails, comma-separated, who may open `/dashboard`; without it nobody can. Personal data, so it is never written in the repository.
  - Locally all of them go in `.env.local` (git-ignored).
- `YOUTUBE_API_KEY` (optional): YouTube Data API key for video view counts, channel names and pictures, and playlist video counts. Set in Vercel (production + preview). Locally, put it in `.env.local` (git-ignored); without it the site still builds and these come from YouTube's public pages or stay empty.

## Database migrations
| Migration | What it does | `dev` branch | Production |
|---|---|---|---|
| `0000_auth_tables.sql` | Better Auth tables: user, session, account, verification | applied 2026-12-12 (claude) | applied 2026-12-13 after #53 merged (claude) |
| `0001_learning.sql` | `user.avatar`; question, lesson_submission, exam_attempt (one open attempt per learner and series), series_completion | applied 2026-12-20 (claude), Aqeedah questions loaded (99 lesson + 100 exam); Tarbiyah questions loaded 2027-01-01 (claude, 126 lesson + 100 exam) | applied 2026-12-22 after #54 merged (claude), Aqeedah questions loaded (99 lesson + 100 exam); Tarbiyah questions loaded 2027-01-01 for #75 (claude, 126 lesson + 100 exam) |

Rollback before any real data: drop the tables of that migration. After learners exist: a new migration, never an edit or a drop.

## Verification
- No automated test suite exists yet. Verify with lint, type check and build, then check the affected pages in both Arabic (`/ar/...`, home at `/`) and English (`/en/...`), at desktop and mobile width.
- Unknown slugs under `/[lang]/content/` and `/[lang]/products/` render the 404 UI with `noindex` and a 200 status (streamed `notFound()`); that is expected.

## Backups
- A daily copy of production's data on the owner's computer (owner, 2026-12-24): `scripts/backup-db.mjs` writes `darislamtech-<local date>_<hhmmss>.json.gz` (every row of user, account, question, lesson_submission, exam_attempt and series_completion, plus the applied migrations; not sessions or verification tokens) in one read-only transaction, never replaces an existing copy, stops on a table it doesn't know, and removes copies 30 days old or older, and any `.part` left by a crash (also after a failed run). It runs from a Windows scheduled task, «darislamtech backup», every day, and as soon as the computer is on after a missed day. The task runs its own copy of the script in the backup folder (outside the repository, with `pg` installed there), not the working folder, so a branch checked out at the time can't change what runs with production's address; after a change to the script, copy it there again. `backup.env` in that folder holds production's `DATABASE_URL`, pasted by the owner himself from Neon (Connect, production branch); a read-only Postgres role for it would be safer. The task runs `run-backup.ps1` in that folder, which adds the output to `backup.log` and, when a run fails, puts «darislamtech backup failed.txt» on the desktop (removed by the next good run): if runs fail for 30 days, the clean-up leaves no copy.
- Restore: `npm run db:migrate` on an empty database, then `node --env-file=<env file> scripts/restore-db.mjs <copy>` (checks that the database has every migration the copy had, by the journal's time, refuses tables that aren't empty, and inserts only the copy's columns; into production only with the owner's approval). Accounts deleted after the copy was taken come back with it and must be deleted again. `--check` tries a copy in a transaction and rolls back, without moving id counters; it locks the tables while it runs, so only on the development branch.

## Deploy
Vercel (Hobby), project `darislamtech`, connected to the public repository `darislamtech/darislamtech`: every merge into `main` deploys production at https://darislamtech.com; every pull request gets a preview URL. `darislamtech.vercel.app` and `www` redirect to the domain. DNS is on Hostinger (A `@` and CNAME `www` point to Vercel; for Resend: TXT `resend._domainkey` and `_dmarc`, CNAME `send` and `rsend`). Roll back from Vercel → Deployments → Instant Rollback.

- Vercel firewall (project → Firewall → Rules): «Limit email sign-in and account emails (claude)», added 2026-12-23 with the owner's approval. One visitor address (IP) gets at most 15 requests in 10 minutes, counted together and per Vercel region, to `/api/auth/sign-up/email`, `/sign-in/email`, `/request-password-reset` and `/send-verification-email`, then 429 (the sign-in form shows «too many tries»), so one address can't quickly use up Resend's 100 emails a day. It is the one rate limiting rule the free plan allows, so a new endpoint that sends emails or checks a password is added to its pattern. People behind one public address (a classroom, a mobile network) share the limit; Google sign-in isn't limited by it.
- GitHub: `main` is protected by the ruleset «Protect main (claude)» (2026-12-23, owner approved): changes come through a pull request only, and the branch can't be deleted or force-pushed.
