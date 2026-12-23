// drizzle-kit settings: the schema in src/db/schema, one SQL migration file per change in src/db/migrations.
// The database comes from .env.local (locally, the Neon "dev" branch): DATABASE_URL_UNPOOLED when set (the direct URL,
// which Neon recommends for migrations), otherwise DATABASE_URL. See AI-Instructions/project/COMMANDS.md.
import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";
import { withVerifiedSsl } from "./src/db/ssl";

loadEnvConfig(process.cwd());

const pooled = process.env.DATABASE_URL;
const direct = process.env.DATABASE_URL_UNPOOLED;

// Both URLs must point at the same Neon branch, or a migration meant for one database lands on another (perhaps
// production) while the app keeps using DATABASE_URL. Neon's pooled host is the direct one with "-pooler" added.
if (pooled && direct) {
  const endpoint = (url: string) => new URL(url).hostname.replace("-pooler.", ".");
  if (endpoint(pooled) !== endpoint(direct)) {
    throw new Error("DATABASE_URL and DATABASE_URL_UNPOOLED point at different databases; fix .env.local first.");
  }
}

export default defineConfig({
  schema: "./src/db/schema/index.ts",
  out: "./src/db/migrations",
  dialect: "postgresql",
  // With sslmode=verify-full, so the certificate stays checked after pg 9 (src/db/ssl.ts).
  dbCredentials: { url: withVerifiedSsl(direct || pooled) ?? "" },
  strict: true,
  verbose: true,
});
