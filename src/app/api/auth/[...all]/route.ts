// Every Better Auth endpoint under /api/auth (Google sign-in and its callback, session, sign-out, delete account).
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

export const { GET, POST } = toNextJsHandler(auth);
