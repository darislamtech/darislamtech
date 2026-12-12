// Learner accounts: sign-in with Google only, through Better Auth, stored in our own database (src/db).
// Kept to the minimum on purpose: no other sign-in methods and no plugins beyond nextCookies, because every extra
// feature adds attack surface (see AI-Instructions/project/RULES.md, "Accounts").
import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { lt } from "drizzle-orm";
import { db } from "@/db";
import * as schema from "@/db/schema";

const NO_GOOGLE_TOKENS = {
  accessToken: null,
  refreshToken: null,
  idToken: null,
  accessTokenExpiresAt: null,
  refreshTokenExpiresAt: null,
};

// Better Auth endpoints the site doesn't use, switched off so they can't be called ("Keep the auth surface minimal").
// Left on: sign-in/social, callback, get-session, sign-out, delete-user, error, ok.
const UNUSED_ENDPOINTS = [
  "/update-user",
  "/change-email",
  "/change-password",
  "/verify-password",
  "/sign-in/email",
  "/sign-up/email",
  "/send-verification-email",
  "/verify-email",
  "/request-password-reset",
  "/reset-password",
  "/link-social",
  "/unlink-account",
  "/list-accounts",
  "/account-info",
  "/get-access-token",
  "/refresh-token",
  "/list-sessions",
  "/update-session",
  "/revoke-session",
  "/revoke-sessions",
  "/revoke-other-sessions",
  "/delete-user/callback",
];

export const auth = betterAuth({
  // https://darislamtech.com in production, http://localhost:3000 locally. The secret is read from BETTER_AUTH_SECRET.
  baseURL: process.env.BETTER_AUTH_URL,
  // In a transaction, so a dropped connection can't leave a user without their Google account (locked out for good)
  // or half a deletion.
  database: drizzleAdapter(db, { provider: "pg", schema, transaction: true }),
  disabledPaths: UNUSED_ENDPOINTS,
  // Sign-in errors (expired or missing state, a refused consent) land on the account page, which shows "sign-in
  // didn't finish", instead of Better Auth's English-only error page.
  onAPIError: { errorURL: "/account" },
  session: {
    // A session lasts 7 days from sign-in (the default expiresIn), then the learner signs in again. Not renewed: pages
    // read the session from Server Components, which can't set the renewed cookie, so a renewal would only move the
    // database row and leave the cookie to die on day 7.
    disableSessionRefresh: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      // Always let the learner pick which Google account to use.
      prompt: "select_account",
    },
  },
  account: {
    // Google's tokens are dropped before they are stored (see the account hooks below). This only covers a token that
    // ever slips through: Better Auth encrypts the access and refresh tokens, but never the ID token.
    encryptOAuthTokens: true,
    // Google is the only way in, so there is nothing to link an account to.
    accountLinking: { enabled: false },
  },
  user: {
    // Learners can delete their account (and with it every row that belongs to them) from the account page.
    deleteUser: { enabled: true },
  },
  databaseHooks: {
    // Keep only the name, email and Google's verified flag (with the Google account ID on the account row): drop the picture.
    user: {
      create: { before: async (user) => ({ data: { ...user, image: null } }) },
      update: { before: async (user) => ({ data: { ...user, image: null } }) },
    },
    // Don't keep Google's tokens: we never call Google after sign-in, and the ID token holds the name, email and
    // picture link in plain text.
    account: {
      create: { before: async (account) => ({ data: { ...account, ...NO_GOOGLE_TOKENS } }) },
      update: { before: async (account) => ({ data: { ...account, ...NO_GOOGLE_TOKENS } }) },
    },
    // Don't keep the visitor's IP address or browser on their sessions (the privacy page says so).
    session: {
      create: {
        before: async (session) => ({ data: { ...session, ipAddress: null, userAgent: null } }),
        // Better Auth deletes an expired session only when its cookie comes back, and an expired sign-in state only when one
        // is read: clear both on each sign-in.
        // A failed cleanup must not block the sign-in itself; the next sign-in tries again.
        after: async () => {
          const now = new Date();
          try {
            await db.delete(schema.session).where(lt(schema.session.expiresAt, now));
            await db.delete(schema.verification).where(lt(schema.verification.expiresAt, now));
          } catch (error) {
            console.error("Clearing expired sessions failed", error);
          }
        },
      },
    },
  },
  // Lets server actions set Better Auth's cookies. Must stay the last plugin.
  plugins: [nextCookies()],
});
