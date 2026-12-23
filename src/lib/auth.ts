// Learner accounts through Better Auth, stored in our own database (src/db): sign-in with Google or an email
// and password, and Facebook when it is on (config/sign-in.ts; owner's decision, 2026-12-20). Kept to what the site
// needs: no plugins beyond nextCookies and every unused endpoint switched off, because every extra feature adds attack
// surface (AI-Instructions/project/RULES.md, "Accounts").
import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { and, eq, lt, ne, notExists } from "drizzle-orm";
import { after } from "next/server";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { actionEmail, sendEmail } from "./email";
import { FACEBOOK_SIGN_IN } from "@/config/sign-in";
import { newAccountName } from "./names";

const NO_PROVIDER_TOKENS = {
  accessToken: null,
  refreshToken: null,
  idToken: null,
  accessTokenExpiresAt: null,
  refreshTokenExpiresAt: null,
};

// Better Auth endpoints the site doesn't use, switched off so they can't be called ("Keep the auth surface minimal").
// Left on: sign-in/social, callback, sign-up/email, sign-in/email, send-verification-email, verify-email,
// request-password-reset, reset-password (and its link), get-session, sign-out, delete-user, error, ok.
// The name and picture are changed by our own server action (src/lib/learning/actions.ts), not /update-user.
const UNUSED_ENDPOINTS = [
  "/update-user",
  "/change-email",
  "/change-password",
  "/verify-password",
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

/** What a new account keeps of what it was given: the name by the site's rule, and never a picture. */
function newAccountFields(user: { name?: unknown; email: string }) {
  return { name: newAccountName(user.name, user.email), image: null };
}

/** An account made with an email and password whose email was never confirmed is removed after this long. */
const UNCONFIRMED_SIGN_UP_DAYS = 1;

/**
 * Clears what nobody will use again, on each sign-in: expired sessions and sign-in states (Better Auth deletes one
 * only when it is read), and email sign-ups never confirmed. An unconfirmed sign-up holds its email address, which
 * would otherwise keep its real owner from signing in with Google or Facebook: Better Auth never joins a sign-in to an
 * account whose email isn't confirmed, which is what keeps someone from planting a password on another person's email.
 */
async function clearStaleRows() {
  const now = new Date();
  await db.delete(schema.session).where(lt(schema.session.expiresAt, now));
  await db.delete(schema.verification).where(lt(schema.verification.expiresAt, now));
  await db.delete(schema.user).where(
    and(
      eq(schema.user.emailVerified, false),
      lt(schema.user.createdAt, new Date(now.getTime() - UNCONFIRMED_SIGN_UP_DAYS * 86_400_000)),
      // Email sign-ups only: a learner who also has Google or Facebook is kept.
      notExists(
        db
          .select({ id: schema.account.id })
          .from(schema.account)
          .where(and(eq(schema.account.userId, schema.user.id), ne(schema.account.providerId, "credential"))),
      ),
    ),
  );
}

/**
 * Someone signs up with an email whose account was never confirmed: the learner again, or the email's owner after someone
 * else signed up with it. With the same password it is the same person, who gets the confirmation link again. With
 * another one we can't tell whose password is the owner's, so none is kept, and a link sent to the email sets a new one
 * (and confirms the email, see `onPasswordReset`). Without this nothing was sent, and the only link in the owner's inbox
 * confirmed the other person's password. A confirmed account gets `tellAccountExists` instead.
 */
async function restartUnconfirmedSignUp(userId: string, request: Request | undefined): Promise<void> {
  const signUp: { password?: unknown; callbackURL?: unknown } = (await request?.json().catch(() => null)) ?? {};
  const { verify } = (await auth.$context).password;
  const restarted = await db.transaction(async (tx) => {
    // A new day before `clearStaleRows` removes it, so the link has its full hour. The update also locks the row: a
    // confirmation at the same moment waits, or has already happened and nothing matches here.
    const [unconfirmed] = await tx
      .update(schema.user)
      .set({ createdAt: new Date() })
      .where(and(eq(schema.user.id, userId), eq(schema.user.emailVerified, false)))
      .returning({ email: schema.user.email });
    if (!unconfirmed) return null;
    const credential = and(eq(schema.account.userId, userId), eq(schema.account.providerId, "credential"));
    const [stored] = await tx.select({ hash: schema.account.password }).from(schema.account).where(credential);
    const samePassword =
      !!stored?.hash && typeof signUp.password === "string" && (await verify({ hash: stored.hash, password: signUp.password }));
    if (!samePassword) await tx.delete(schema.account).where(credential);
    return { email: unconfirmed.email, samePassword };
  });
  if (!restarted) return;
  const { email, samePassword } = restarted;
  if (samePassword) {
    // Read from the raw body, so checked here: only a page of this site.
    const { callbackURL } = signUp;
    const page = typeof callbackURL === "string" && /^\/(?![\/\\])/.test(callbackURL) ? callbackURL : "/account";
    await auth.api.sendVerificationEmail({ body: { email, callbackURL: page } });
  } else {
    // Without a language: the site opens it in the reader's (src/proxy.ts).
    await auth.api.requestPasswordReset({ body: { email, redirectTo: "/account/reset-password" } });
  }
}

/**
 * Someone signs up with the email of a confirmed account: a learner who forgot they have one, or someone else. The page
 * answers as for a new sign-up, so it doesn't tell who has an account; the email tells the inbox's owner instead, with
 * the way back in. Nothing on the account changes.
 */
async function tellAccountExists(email: string): Promise<void> {
  // Without a language: the site opens it in the reader's (src/proxy.ts).
  const signIn = new URL("/account", (await auth.$context).baseURL).href;
  await sendEmail(
    actionEmail({
      to: email,
      subject: "لديك حساب بالفعل · You already have an account — دار الإسلام والتقنية",
      url: signIn,
      ar: {
        lines: [
          "طلب أحدٌ إنشاء حساب في دار الإسلام والتقنية بهذا البريد، وله حساب بالفعل، فلم يتغير فيه شيء.",
          "ادخل إليه بالطريقة التي استخدمتها من قبل: حساب جوجل أو كلمة المرور. وإن نسيت كلمة المرور فاختر «نسيت كلمة المرور؟» في صفحة الدخول. وإن لم تطلب ذلك فتجاهل هذه الرسالة.",
        ],
        button: "الدخول إلى حسابك",
      },
      en: {
        lines: [
          "Someone asked to create a Dar Islam & Technology account with this email. It already has one, so nothing changed.",
          "Sign in the way you did before: with Google or your password. If you forgot your password, choose \"Forgot your password?\" on the sign-in page. If it wasn't you, ignore this email.",
        ],
        button: "Sign in",
      },
    }),
  );
}

export const auth = betterAuth({
  // https://darislamtech.com in production, http://localhost:3000 locally. The secret is read from BETTER_AUTH_SECRET.
  baseURL: process.env.BETTER_AUTH_URL,
  // In a transaction, so a dropped connection can't leave a user without their way in (locked out for good) or half a
  // deletion.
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
  emailAndPassword: {
    enabled: true,
    // No session until the email is confirmed. A sign-up with an email that already has an account answers like a new
    // one: the same fields (newAccountFields, avatar), and without waiting for the email (advanced.backgroundTasks).
    // This makes it harder to find out who has an account, not impossible: signing in right after such a sign-up says
    // "confirm your email" for a new account only, a message learners need.
    requireEmailVerification: true,
    onExistingUserSignUp: ({ user }, request) =>
      user.emailVerified ? tellAccountExists(user.email) : restartUnconfirmedSignUp(user.id, request),
    customSyntheticUser: ({ coreFields, id }) => ({ ...coreFields, ...newAccountFields(coreFields), avatar: null, id }),
    minPasswordLength: 8,
    maxPasswordLength: 128,
    // A new password signs the learner out everywhere else.
    revokeSessionsOnPasswordReset: true,
    // The link only reaches the email's owner, so using it confirms the email like the confirmation link does.
    async onPasswordReset({ user }) {
      if (user.emailVerified) return;
      await db.update(schema.user).set({ emailVerified: true }).where(eq(schema.user.id, user.id));
    },
    async sendResetPassword({ user, url }) {
      if (!user.emailVerified) {
        await sendEmail(
          actionEmail({
            to: user.email,
            subject: "كلمة مرور لحسابك · Set your password — دار الإسلام والتقنية",
            url,
            ar: {
              lines: [
                "لهذا البريد حساب في دار الإسلام والتقنية لم يتأكد بريده بعد.",
                "اضغط الزر لتعيين كلمة مرور للحساب، ويتأكد بريدك معها. الرابط صالح لساعة واحدة. إن لم تطلب حسابًا فتجاهل هذه الرسالة.",
              ],
              button: "تعيين كلمة المرور",
            },
            en: {
              lines: [
                "This email has a Dar Islam & Technology account whose email isn't confirmed yet.",
                "Press the button to set the account's password, which confirms your email too. The link works for one hour. If you didn't ask for an account, ignore this email.",
              ],
              button: "Set the password",
            },
          }),
        );
        return;
      }
      await sendEmail(
        actionEmail({
          to: user.email,
          subject: "كلمة مرور جديدة · New password — دار الإسلام والتقنية",
          url,
          ar: {
            lines: [
              "طلبتَ تعيين كلمة مرور جديدة لحسابك في دار الإسلام والتقنية.",
              "الرابط صالح لساعة واحدة. إن لم تطلب ذلك فتجاهل هذه الرسالة، ولن يتغير شيء.",
            ],
            button: "تعيين كلمة مرور جديدة",
          },
          en: {
            lines: [
              "You asked for a new password for your Dar Islam & Technology account.",
              "The link works for one hour. If it wasn't you, ignore this email and nothing changes.",
            ],
            button: "Set a new password",
          },
        }),
      );
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    // Signing in before confirming sends the link again.
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    async sendVerificationEmail({ user, url }) {
      await sendEmail(
        actionEmail({
          to: user.email,
          subject: "تأكيد بريدك · Confirm your email — دار الإسلام والتقنية",
          url,
          ar: {
            lines: [
              "أهلًا بك في دار الإسلام والتقنية.",
              "اضغط الزر لتأكيد بريدك وتفعيل حسابك. الرابط صالح لساعة واحدة. إن لم تنشئ حسابًا فتجاهل هذه الرسالة.",
            ],
            button: "تأكيد البريد",
          },
          en: {
            lines: [
              "Welcome to Dar Islam & Technology.",
              "Press the button to confirm your email and open your account. The link works for one hour. If you didn't sign up, ignore this email.",
            ],
            button: "Confirm email",
          },
        }),
      );
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      // Always let the learner pick which Google account to use.
      prompt: "select_account",
    },
    facebook: {
      enabled: FACEBOOK_SIGN_IN,
      clientId: process.env.FACEBOOK_CLIENT_ID ?? "",
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET ?? "",
      // Facebook gives an app the email only once its owner has confirmed it, but Better Auth marks it unconfirmed,
      // which would send Facebook learners a "confirm your email" email. It is trusted for linking (accountLinking).
      mapProfileToUser: () => ({ emailVerified: true }),
    },
  },
  account: {
    // The providers' tokens are dropped before they are stored (see the account hooks below). This only covers a token
    // that ever slips through: Better Auth encrypts the access and refresh tokens, but never the ID token.
    encryptOAuthTokens: true,
    // One account per email: signing in with Google or Facebook with the email of an existing account adds that way in
    // to it, but only when that account's email is confirmed (Better Auth's default), so a password planted on someone
    // else's email is joined to their Google or Facebook only if they press the confirmation link of a sign-up they
    // didn't make (the email tells them to ignore it, the message after a refused sign-in to sign in with their password
    // first or set a new one, and signing up with their own drops that password). Both providers give only confirmed emails.
    accountLinking: { enabled: true, trustedProviders: ["google", "facebook"] },
  },
  user: {
    // Learners can delete their account (and with it every row that belongs to them) from the account page.
    deleteUser: { enabled: true },
    additionalFields: {
      // The picture the learner picks from ours (src/content/avatars.ts); set only by our profile action.
      avatar: { type: "string", required: false, input: false },
    },
  },
  databaseHooks: {
    // Keep only the name, email and verified flag (with the provider's account ID on the account row): drop the picture.
    user: {
      create: { before: async (user) => ({ data: { ...user, ...newAccountFields(user) } }) },
      update: { before: async (user) => ({ data: { ...user, image: null } }) },
    },
    // Don't keep Google's or Facebook's tokens: we never call them after sign-in, and the ID token holds the name, email
    // and picture link in plain text.
    account: {
      create: { before: async (account) => ({ data: { ...account, ...NO_PROVIDER_TOKENS } }) },
      update: { before: async (account) => ({ data: { ...account, ...NO_PROVIDER_TOKENS } }) },
    },
    // Don't keep the visitor's IP address or browser on their sessions (the privacy page says so).
    session: {
      create: {
        before: async (session) => ({ data: { ...session, ipAddress: null, userAgent: null } }),
        // A failed cleanup must not block the sign-in itself; the next sign-in tries again.
        after: async () => {
          try {
            await clearStaleRows();
          } catch (error) {
            console.error("Clearing stale sign-in rows failed", error);
          }
        },
      },
    },
  },
  // Every page asks who is signed in (components/layout/account-link.tsx), so people sharing one address (a university, a
  // mobile network) must not use up the default 100 requests between them.
  rateLimit: { customRules: { "/get-session": { window: 10, max: 1000 } } },
  // Emails are sent after the response, so a slow email service doesn't hold up signing up.
  advanced: { backgroundTasks: { handler: (task) => after(() => task) } },
  // Lets server actions set Better Auth's cookies. Must stay the last plugin.
  plugins: [nextCookies()],
});
