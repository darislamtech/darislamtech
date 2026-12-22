"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { fill } from "@/lib/text";
import type { Dictionary } from "@/i18n/dictionaries";
import { FacebookIcon, GoogleIcon } from "@/components/icons";
import { buttonClasses } from "@/components/ui";
import { FACEBOOK_SIGN_IN } from "@/config/sign-in";
import { cn } from "@/lib/cn";

type Text = Dictionary["account"];
type Mode = "signIn" | "signUp" | "forgot";
type Notice = { kind: "info" | "error"; message: string } | null;

const MIN_PASSWORD = 8;

/** Better Auth's error codes for the messages we show; anything else gets the general "try again". */
function errorMessage(text: Text, error: { code?: string; status?: number }): string {
  if (error.status === 429) return text.messages.tooMany;
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return text.messages.wrongCredentials;
    case "EMAIL_NOT_VERIFIED":
      return text.messages.notVerified;
    case "PASSWORD_TOO_SHORT":
      return text.messages.shortPassword;
    default:
      return text.error;
  }
}

const fieldClasses =
  "mt-1.5 block h-12 w-full rounded-2xl border border-line-strong bg-surface px-4 text-ink placeholder:text-muted focus:border-primary focus:outline-none";

/**
 * Signing in: Google first (and Facebook when it is on), then an email and password (sign in, make an account, or get
 * a link to set a new password). After signing in the learner lands on `returnTo`; failed social sign-ins come back to
 * the account page (`accountPath`).
 */
export function SignInPanel({ text, returnTo, accountPath }: { text: Text; returnTo: string; accountPath: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signIn");
  const [pending, setPending] = useState<"google" | "facebook" | "email" | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [showPassword, setShowPassword] = useState(false);

  async function social(provider: "google" | "facebook") {
    setPending(provider);
    setNotice(null);
    const { error } = await authClient.signIn.social({ provider, callbackURL: returnTo, errorCallbackURL: accountPath });
    // On success the browser is already leaving for the provider.
    if (error) {
      setPending(null);
      setNotice({ kind: "error", message: text.error });
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    setNotice(null);

    if (mode !== "forgot" && password.length < MIN_PASSWORD) {
      setNotice({ kind: "error", message: text.messages.shortPassword });
      return;
    }
    setPending("email");

    if (mode === "forgot") {
      const { error } = await authClient.requestPasswordReset({ email, redirectTo: `${accountPath}/reset-password` });
      setPending(null);
      // The same answer whether or not the email has an account.
      setNotice(error?.status === 429 ? { kind: "error", message: text.messages.tooMany } : { kind: "info", message: text.forgot.sent });
      return;
    }

    if (mode === "signUp") {
      const name = String(form.get("name") ?? "").trim();
      const { error } = await authClient.signUp.email({ name, email, password, callbackURL: returnTo });
      setPending(null);
      setNotice(
        error
          ? { kind: "error", message: errorMessage(text, error) }
          : { kind: "info", message: fill(text.messages.checkEmail, { email }) },
      );
      return;
    }

    const { error } = await authClient.signIn.email({ email, password, callbackURL: returnTo });
    if (error) {
      setPending(null);
      setNotice({ kind: error.code === "EMAIL_NOT_VERIFIED" ? "info" : "error", message: errorMessage(text, error) });
      return;
    }
    router.push(returnTo);
    router.refresh();
  }

  const busy = pending !== null;

  return (
    <div className="space-y-6">
      <div className={cn("grid gap-3", FACEBOOK_SIGN_IN && "sm:grid-cols-2")}>
        <button
          type="button"
          onClick={() => social("google")}
          disabled={busy}
          className={buttonClasses({ variant: "secondary", size: "lg", className: "w-full" })}
        >
          <GoogleIcon className="size-5" />
          {pending === "google" ? text.redirecting : text.google}
        </button>
        {FACEBOOK_SIGN_IN && (
          <button
            type="button"
            onClick={() => social("facebook")}
            disabled={busy}
            className={buttonClasses({ variant: "secondary", size: "lg", className: "w-full" })}
          >
            <FacebookIcon className="size-5" />
            {pending === "facebook" ? text.redirecting : text.facebook}
          </button>
        )}
      </div>

      <div className="flex items-center gap-4 text-sm text-muted" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        {text.or}
        <span className="h-px flex-1 bg-line" />
      </div>

      <section aria-label={text.tabs.label} className="rounded-3xl border border-line bg-surface p-5 shadow-panel sm:p-6">
        {mode === "forgot" ? (
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-ink">{text.forgot.title}</h2>
            <p className="text-sm leading-relaxed text-ink-2">{text.forgot.body}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-1 rounded-full bg-paper-2 p-1" role="group">
            {(["signIn", "signUp"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={mode === tab}
                onClick={() => {
                  setMode(tab);
                  setNotice(null);
                }}
                className={cn(
                  "h-11 rounded-full text-sm font-semibold text-ink-2 transition-colors",
                  mode === tab && "bg-surface text-ink shadow-panel",
                )}
              >
                {text.tabs[tab]}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={submit} className="mt-5 space-y-4">
          {mode === "signUp" && (
            <label className="block text-sm font-semibold text-ink">
              {text.form.name}
              <input name="name" required maxLength={60} autoComplete="name" className={fieldClasses} />
            </label>
          )}
          <label className="block text-sm font-semibold text-ink">
            {text.form.email}
            <input
              name="email"
              type="email"
              required
              dir="ltr"
              autoComplete="email"
              className={cn(fieldClasses, "text-start")}
            />
          </label>
          {mode !== "forgot" && (
            <div>
              <label className="block text-sm font-semibold text-ink">
                {text.form.password}
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={MIN_PASSWORD}
                  maxLength={128}
                  dir="ltr"
                  autoComplete={mode === "signUp" ? "new-password" : "current-password"}
                  className={cn(fieldClasses, "text-start")}
                />
              </label>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                <label className="inline-flex min-h-11 items-center gap-2 text-ink-2">
                  <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={(event) => setShowPassword(event.target.checked)}
                    className="size-4 accent-primary"
                  />
                  {text.form.showPassword}
                </label>
                {mode === "signUp" ? (
                  <span className="text-muted">{text.form.passwordHint}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMode("forgot");
                      setNotice(null);
                    }}
                    className="min-h-11 font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {text.form.forgot}
                  </button>
                )}
              </div>
            </div>
          )}

          {notice && (
            <p
              role={notice.kind === "error" ? "alert" : "status"}
              className={cn(
                "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                notice.kind === "error" ? "bg-danger-soft text-danger-ink" : "bg-success-soft text-ink",
              )}
            >
              {notice.message}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={busy} className={buttonClasses({ size: "lg" })}>
              {pending === "email"
                ? text.form.sending
                : mode === "signUp"
                  ? text.form.signUp
                  : mode === "forgot"
                    ? text.forgot.send
                    : text.form.signIn}
            </button>
            {mode === "forgot" && (
              <button
                type="button"
                onClick={() => {
                  setMode("signIn");
                  setNotice(null);
                }}
                className={buttonClasses({ variant: "ghost" })}
              >
                {text.forgot.back}
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
