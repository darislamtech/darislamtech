// Puts a copy from scripts/backup-db.mjs back into a database (production only with the owner's approval):
//   node --env-file=<env file> scripts/restore-db.mjs <copy.json.gz>          into a database whose tables are empty
//   node --env-file=<env file> scripts/restore-db.mjs <copy.json.gz> --check  tries it in a transaction and undoes it
// The tables must exist with every migration the copy had (`npm run db:migrate` on the same database first). --check
// empties the tables inside its transaction, locking them while it runs, and rolls back: only on the development branch.
// A restore brings back accounts deleted after the copy was taken; delete them again afterwards.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import pg from "pg";

const TABLES = ["user", "account", "question", "lesson_submission", "exam_attempt", "series_completion"];
const [file, flag] = process.argv.slice(2);
if (!file || !process.env.DATABASE_URL || (flag && flag !== "--check")) {
  console.error("Usage: node --env-file=<env file> scripts/restore-db.mjs <copy.json.gz> [--check]");
  process.exit(1);
}
const check = flag === "--check";
const backup = JSON.parse(gunzipSync(readFileSync(file)).toString("utf8"));

// With sslmode=verify-full, so the certificate stays checked after pg 9: a copy of src/db/ssl.ts.
const url = process.env.DATABASE_URL.replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
const client = new pg.Client({ connectionString: url, connectionTimeoutMillis: 20_000 });
await client.connect();
try {
  // The database must have every migration the copy was taken with, or its tables may lack columns. Compared by the
  // journal's time, as drizzle itself does: the hash changes with the file's line endings.
  const { rows: applied } = await client.query('select created_at from drizzle."__drizzle_migrations"');
  const times = new Set(applied.map((row) => Number(row.created_at)));
  const missing = (backup.migrations ?? []).filter((migration) => !times.has(Number(migration.created_at)));
  if (missing.length > 0) throw new Error(`${missing.length} migration(s) of the copy aren't applied here: run db:migrate first.`);

  await client.query("BEGIN");
  if (check) {
    await client.query(`truncate ${TABLES.map((table) => `"${table}"`).join(", ")} cascade`);
  } else {
    for (const table of TABLES) {
      const { rows } = await client.query(`select exists (select 1 from "${table}") as used`);
      if (rows[0].used) throw new Error(`"${table}" isn't empty: restore only into empty tables.`);
    }
  }
  for (const table of TABLES) {
    const rows = backup.tables[table] ?? [];
    if (rows.length > 0) {
      // Only the copy's columns, so a column added by a later migration gets its default. Postgres turns each JSON
      // value back into its column's type.
      const columns = Object.keys(rows[0]).map((column) => `"${column.replaceAll('"', '""')}"`).join(", ");
      await client.query(
        `insert into "${table}" (${columns}) select ${columns} from json_populate_recordset(null::"${table}", $1::json)`,
        [JSON.stringify(rows)],
      );
    }
    // Serial ids continue after the highest restored one. Not in --check: Postgres never rolls a counter back.
    const { rows: serial } = await client.query("select pg_get_serial_sequence($1, 'id') as name", [`"${table}"`]);
    if (serial[0].name && !check) {
      await client.query(`select setval($1, coalesce((select max(id) from "${table}"), 0) + 1, false)`, [serial[0].name]);
    }
    const { rows: count } = await client.query(`select count(*)::int as n from "${table}"`);
    if (count[0].n !== rows.length) throw new Error(`"${table}": ${count[0].n} rows after restoring ${rows.length}.`);
    console.log(`${table}: ${rows.length}`);
  }
  await client.query(check ? "ROLLBACK" : "COMMIT");
  console.log(check ? `The copy of ${backup.takenAt} restores; rolled back, nothing changed.` : `Restored the copy of ${backup.takenAt}.`);
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  await client.end();
}
