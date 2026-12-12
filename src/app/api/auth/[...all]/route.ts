// Every Better Auth endpoint under /api/auth (Google sign-in and its callback, session, sign-out, delete account).
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

const handler = toNextJsHandler(auth);

// Better Auth's disabledPaths (src/lib/auth.ts) matches exact paths only, so the password-reset link endpoint
// (/reset-password/<token>) can't be listed there. We have no passwords: answer it with 404 before it reaches the database.
function isUnused(request: Request) {
  return new URL(request.url).pathname.startsWith("/api/auth/reset-password/");
}

export function GET(request: Request) {
  return isUnused(request) ? new Response("Not Found", { status: 404 }) : handler.GET(request);
}

export function POST(request: Request) {
  return isUnused(request) ? new Response("Not Found", { status: 404 }) : handler.POST(request);
}
