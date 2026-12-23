// Neon's URL asks for sslmode=require. pg 8 checks the server's certificate for it anyway (as verify-full) and warns that
// pg 9 will stop checking it. Asking for verify-full keeps the check after that update and ends the warning; nothing else
// in the URL changes. Used by the site (src/db/index.ts) and drizzle-kit (drizzle.config.ts); scripts/seed-questions.mjs
// has a copy, since it runs as plain JavaScript. Not server-only, so drizzle.config.ts can import it.
export function withVerifiedSsl(url: string | undefined): string | undefined {
  return url?.replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
}
