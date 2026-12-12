// drizzle-kit settings: the schema in src/db/schema, one SQL migration file per change in src/db/migrations.
// DATABASE_URL comes from .env.local (locally, the Neon "dev" branch); see AI-Instructions/project/COMMANDS.md.
import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";

loadEnvConfig(process.cwd());

export default defineConfig({
  schema: "./src/db/schema/index.ts",
  out: "./src/db/migrations",
  dialect: "postgresql",
  // Migrations use the direct connection when there is one (Neon recommends it over the pooled DATABASE_URL).
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || "" },
  strict: true,
  verbose: true,
});
