"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import type { Dictionary } from "@/i18n/dictionaries";
import { buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";

const MIN_PASSWORD = 8;

/** Sets a new password with the token from the reset link; then sends the learner to sign in with it. */
export function ResetPasswordForm({ token, text, accountPath }: { token: string; text: Dictionary["account"]; accountPath: string }) {
  const [state, setState] = useState<"idle" | "pending" | "done" | "invalid" | "short" | "error">("idle");
  const [showPassword, setShowPassword] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const newPassword = String(new FormData(event.currentTarget).get("password") ?? "");
    if (newPassword.length < MIN_PASSWORD) {
      setState("short");
      return;
    }
    setState("pending");
    const { error } = await authClient.resetPassword({ newPassword, token });
    // USER_NOT_FOUND: the account is gone (deleted, or never confirmed and cleared after a day), so trying again won't help.
    const invalid = error?.code === "INVALID_TOKEN" || error?.code === "USER_NOT_FOUND";
    setState(!error ? "done" : invalid ? "invalid" : error.code === "PASSWORD_TOO_SHORT" ? "short" : "error");
  }

  if (state === "done" || state === "invalid") {
    return (
      <div className="space-y-5">
        <p role="status" className={cn("rounded-2xl px-4 py-3 leading-relaxed", state === "done" ? "bg-success-soft text-ink" : "bg-danger-soft text-danger-ink")}>
          {state === "done" ? text.reset.done : text.reset.invalid}
        </p>
        <Link href={accountPath} className={buttonClasses({ size: "lg" })}>
          {text.reset.toSignIn}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl border border-line bg-surface p-5 shadow-panel sm:p-6">
      <p className="leading-relaxed text-ink-2">{text.reset.body}</p>
      <label className="block text-sm font-semibold text-ink">
        {text.form.newPassword}
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          required
          minLength={MIN_PASSWORD}
          maxLength={128}
          dir="ltr"
          autoComplete="new-password"
          className="mt-1.5 block h-12 w-full rounded-2xl border border-line-strong bg-surface px-4 text-start text-ink focus:border-primary focus:outline-none"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <label className="inline-flex min-h-11 items-center gap-2 text-ink-2">
          <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} className="size-4 accent-primary" />
          {text.form.showPassword}
        </label>
        <span className="text-muted">{text.form.passwordHint}</span>
      </div>
      {(state === "short" || state === "error") && (
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger-ink">
          {state === "short" ? text.messages.shortPassword : text.error}
        </p>
      )}
      <button type="submit" disabled={state === "pending"} className={buttonClasses({ size: "lg" })}>
        {state === "pending" ? text.form.sending : text.reset.save}
      </button>
    </form>
  );
}
