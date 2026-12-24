// A copy of the site's data on the owner's computer, run every day by a Windows scheduled task (owner, 2026-12-24):
//   node --env-file=<backup.env> backup-db.mjs <folder>
// backup.env sits outside the repository and holds DATABASE_URL (production's). Read only: one read-only transaction,
// so the copy is consistent and nothing in the database changes. Writes <folder>/darislamtech-<local date>_<hhmmss>.json.gz
// with every row of the tables below as JSON, and removes copies KEEP_DAYS old or older, also when the copy fails.
// Sessions and verification tokens are left out: they only matter for hours or days, and a restored session would sign
// someone in. A table the script doesn't know stops it, so a new one is never left out unnoticed.
// Restore with scripts/restore-db.mjs.
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import pg from "pg";

/** In the order a restore inserts them: each table after the ones it points at. */
const TABLES = ["user", "account", "question", "lesson_submission", "exam_attempt", "series_completion"];
const LEFT_OUT = ["session", "verification"];
const KEEP_DAYS = 30;
// A copy, or a .part left by a crash while writing one: both hold learners' data, so both are removed in time.
const COPY = /^darislamtech-(\d{4}-\d{2}-\d{2})_\d{6}\.json\.gz(?:\.part)?$/;

const folder = process.argv[2];
if (!folder || !process.env.DATABASE_URL) {
  console.error("Usage: node --env-file=<backup.env> backup-db.mjs <folder> (DATABASE_URL in the env file).");
  process.exit(1);
}
mkdirSync(folder, { recursive: true });

/** The computer's own date and time, which is what the owner reads in the file names. */
const stamp = (date) => {
  const two = (n) => String(n).padStart(2, "0");
  const time = `${two(date.getHours())}${two(date.getMinutes())}${two(date.getSeconds())}`;
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}_${time}`;
};

/** Removes copies whose date is KEEP_DAYS or more days ago, by the date in their name. */
function removeOld() {
  const limit = stamp(new Date(Date.now() - KEEP_DAYS * 86_400_000)).slice(0, 10);
  const old = readdirSync(folder).filter((file) => {
    const date = COPY.exec(file)?.[1];
    return date !== undefined && date <= limit;
  });
  for (const file of old) rmSync(join(folder, file));
  return old.length;
}

try {
  // With sslmode=verify-full, so the certificate stays checked after pg 9: a copy of src/db/ssl.ts.
  const url = process.env.DATABASE_URL.replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
  // Time limits, so a database that doesn't answer ends the run instead of holding the next days' runs.
  const client = new pg.Client({ connectionString: url, connectionTimeoutMillis: 20_000, query_timeout: 120_000 });
  await client.connect();
  const backup = { takenAt: new Date().toISOString(), tables: {} };
  try {
    await client.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
    const { rows: existing } = await client.query(
      "select table_name as name from information_schema.tables where table_schema = 'public' and table_type = 'BASE TABLE'",
    );
    const unknown = existing.map((row) => row.name).filter((name) => !TABLES.includes(name) && !LEFT_OUT.includes(name));
    if (unknown.length > 0) throw new Error(`Tables this script doesn't know: ${unknown.join(", ")}. Add them to TABLES.`);
    for (const table of TABLES) {
      const { rows } = await client.query(`select coalesce(json_agg(t), '[]'::json) as rows from "${table}" t`);
      backup.tables[table] = rows[0].rows;
    }
    const { rows } = await client.query(
      `select coalesce(json_agg(m order by id), '[]'::json) as rows from drizzle."__drizzle_migrations" m`,
    );
    backup.migrations = rows[0].rows;
    await client.query("COMMIT");
  } finally {
    await client.end();
  }

  // Written under a temporary name and then renamed, so a crash never leaves a broken copy; an existing copy is kept.
  const name = `darislamtech-${stamp(new Date())}.json.gz`;
  const temporary = join(folder, `${name}.part`);
  if (existsSync(join(folder, name))) throw new Error(`${name} exists already.`);
  writeFileSync(temporary, gzipSync(JSON.stringify(backup)), { flag: "wx" });
  renameSync(temporary, join(folder, name));
  const counts = TABLES.map((table) => `${table} ${backup.tables[table].length}`).join(", ");
  console.log(`${new Date().toISOString()} saved ${name} (${counts}).`);
} catch (error) {
  console.error(`${new Date().toISOString()} backup failed: ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
} finally {
  console.log(`${new Date().toISOString()} removed ${removeOld()} copies ${KEEP_DAYS} days old or older.`);
}
