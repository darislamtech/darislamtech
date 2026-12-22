// Every Better Auth endpoint under /api/auth (sign-in with Google or email and password, Facebook when on, their callbacks,
// email confirmation and password reset links, session, sign-out, delete account). Endpoints the site doesn't use are
// switched off in src/lib/auth.ts.
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

export const { GET, POST } = toNextJsHandler(auth);
