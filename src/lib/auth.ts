// Learner accounts: sign-in with Google only, through Better Auth, stored in our own database (src/db).
// Kept to the minimum on purpose: no other sign-in methods and no plugins beyond nextCookies, because every extra
// feature adds attack surface (see AI-Instructions/project/RULES.md, "Accounts").
import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";

const NO_GOOGLE_TOKENS = {
  accessToken: null,
  refreshToken: null,
  idToken: null,
  accessTokenExpiresAt: null,
  refreshTokenExpiresAt: null,
};

export const auth = betterAuth({
  // https://darislamtech.com in production, http://localhost:3000 locally. The secret is read from BETTER_AUTH_SECRET.
  baseURL: process.env.BETTER_AUTH_URL,
  database: drizzleAdapter(db, { provider: "pg", schema }),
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
    // Keep only the name and email: drop the Google profile picture.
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
      create: { before: async (session) => ({ data: { ...session, ipAddress: null, userAgent: null } }) },
    },
  },
  // Lets server actions set Better Auth's cookies. Must stay the last plugin.
  plugins: [nextCookies()],
});
