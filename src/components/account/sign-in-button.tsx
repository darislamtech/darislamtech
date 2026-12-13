"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { buttonClasses } from "@/components/ui";

/** Starts Google sign-in; Google sends the learner back to `returnTo` (with `?error=` when sign-in failed). */
export function SignInButton({
  returnTo,
  label,
  pendingLabel,
  errorLabel,
}: {
  returnTo: string;
  label: string;
  pendingLabel: string;
  errorLabel: string;
}) {
  const [state, setState] = useState<"idle" | "pending" | "error">("idle");

  async function signIn() {
    setState("pending");
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: returnTo,
      errorCallbackURL: returnTo,
    });
    // On success the browser is already leaving for Google.
    if (error) setState("error");
  }

  return (
    <div className="space-y-3">
      <button type="button" onClick={signIn} disabled={state === "pending"} className={buttonClasses({ size: "lg" })}>
        {state === "pending" ? pendingLabel : label}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-ink-2">
          {errorLabel}
        </p>
      )}
    </div>
  );
}
