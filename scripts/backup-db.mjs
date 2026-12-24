// A copy of the site's data on the owner's computer, run every day by a Windows scheduled task (owner, 2026-12-24):
//   node --env-file=<backup.env> scripts/backup-db.mjs <folder>
// backup.env sits outside the repository and holds DATABASE_URL (production's). Read only: one read-only transaction,
// so the copy is consistent and nothing in the database changes. Writes <folder>/darislamtech-<date>.json.gz with every
// row of the tables below as JSON, keeps the newest KEEP copies and removes older ones. Sessions and verification
// tokens are left out: they only matter for a few hours or days, and a restored session would sign someone in.
// Restore with scripts/restore-db.mjs.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import pg from "pg";

/** In the order a restore inserts them: each table after the ones it points at. */
export const TABLES = ["user", "account", "question", "lesson_submission", "exam_attempt", "series_completion"];
const KEEP = 30;

const folder = process.argv[2];
if (!folder || !process.env.DATABASE_URL) {
  console.error("Usage: node --env-file=<backup.env> scripts/backup-db.mjs <folder> (DATABASE_URL in the env file).");
  process.exit(1);
}

// With sslmode=verify-full, so the certificate stays checked after pg 9: a copy of src/db/ssl.ts.
const url = process.env.DATABASE_URL.replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
const client = new pg.Client({ connectionString: url });
await client.connect();
const backup = { takenAt: new Date().toISOString(), tables: {} };
try {
  await client.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
  for (const table of TABLES) {
    const { rows } = await client.query(`select coalesce(json_agg(t), '[]'::json) as rows from "${table}" t`);
    backup.tables[table] = rows[0].rows;
  }
  const { rows } = await client.query(`select coalesce(json_agg(m order by id), '[]'::json) as rows from drizzle."__drizzle_migrations" m`);
  backup.migrations = rows[0].rows;
  await client.query("COMMIT");
} finally {
  await client.end();
}

mkdirSync(folder, { recursive: true });
const name = `darislamtech-${backup.takenAt.slice(0, 10)}.json.gz`;
writeFileSync(join(folder, name), gzipSync(JSON.stringify(backup)));
const old = readdirSync(folder).filter((file) => /^darislamtech-\d{4}-\d{2}-\d{2}\.json\.gz$/.test(file)).sort().reverse().slice(KEEP);
for (const file of old) rmSync(join(folder, file));
const counts = TABLES.map((table) => `${table} ${backup.tables[table].length}`).join(", ");
console.log(`${new Date().toISOString()} saved ${name} (${counts}); removed ${old.length} older copies.`);
