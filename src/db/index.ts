// The one connection to the site's Postgres database. Plain Postgres through `pg`, so moving off Neon only changes
// DATABASE_URL. Server only: the connection string is a secret.
import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { withVerifiedSsl } from "./ssl";

// One pool per server instance; in development it survives hot reloads instead of opening a new pool on every edit.
const globalForDb = globalThis as typeof globalThis & { dbPool?: Pool };

function createPool(): Pool {
  const newPool = new Pool({
    // Read when the first query runs, so the site still builds without a database.
    // With sslmode=verify-full, so the certificate stays checked after pg 9 (./ssl.ts).
    connectionString: withVerifiedSsl(process.env.DATABASE_URL),
    // Serverless functions run many small instances: keep each one's pool small and let idle connections go.
    max: 5,
    idleTimeoutMillis: 10_000,
    // Fail fast instead of hanging the request until the function times out when the database can't be reached.
    connectionTimeoutMillis: 10_000,
  });
  // The database closes idle connections (Neon does when it goes to sleep). The pool has already dropped such a
  // connection and the next query opens a new one, but without a listener Node ends the whole process on this event.
  newPool.on("error", (error) => console.warn("An idle database connection was closed:", error.message));
  // A connection in use (inside a transaction) reports its closing on itself, not on the pool. Its query already fails,
  // and the request with it; the listener only keeps the process up.
  newPool.on("connect", (client) => client.on("error", () => {}));
  return newPool;
}

const pool = globalForDb.dbPool ?? createPool();

if (process.env.NODE_ENV !== "production") globalForDb.dbPool = pool;

export const db = drizzle(pool, { schema });
