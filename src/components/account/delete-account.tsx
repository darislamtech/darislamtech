"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { forgetAccount } from "@/components/layout/remembered-account";
import { buttonClasses } from "@/components/ui";

type DeleteAccountText = {
  title: string;
  body: string;
  delete: string;
  confirm: string;
  cancel: string;
  reauth: string;
  reauthButton: string;
  error: string;
};

// Better Auth asks for a recent sign-in before deleting an account: a session older than a day gets this code, and the
// learner signs out and in again first, with whichever way they use.
const RECENT_SIGN_IN_REQUIRED = "SESSION_EXPIRED";

/** Deletes the learner's account for good, after a second click to confirm. */
export function DeleteAccount({ text }: { text: DeleteAccountText }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "confirming" | "pending" | "reauth" | "error">("idle");

  async function deleteAccount() {
    setState("pending");
    const { error } = await authClient.deleteUser();
    if (error) {
      setState(error.code === RECENT_SIGN_IN_REQUIRED ? "reauth" : "error");
      return;
    }
    forgetAccount();
    // The account and its session are gone: show the signed-out page.
    router.refresh();
  }

  async function signOutToSignInAgain() {
    setState("pending");
    const { error } = await authClient.signOut();
    if (error) {
      setState("error");
      return;
    }
    forgetAccount();
    // The account page now shows the sign-in panel.
    router.refresh();
  }

  return (
    <section aria-labelledby="delete-account-title" className="space-y-3">
      <h2 id="delete-account-title" className="font-display text-lg font-semibold text-ink">
        {text.title}
      </h2>
      <p className="leading-relaxed text-ink-2">{text.body}</p>

      {(state === "idle" || state === "error") && (
        <button type="button" onClick={() => setState("confirming")} className={buttonClasses({ variant: "secondary" })}>
          {text.delete}
        </button>
      )}

      {(state === "confirming" || state === "pending") && (
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={deleteAccount}
            disabled={state === "pending"}
            className={buttonClasses({
              variant: "secondary",
              className: "border-danger text-danger-ink hover:border-danger hover:bg-danger-soft",
            })}
          >
            {text.confirm}
          </button>
          <button
            type="button"
            onClick={() => setState("idle")}
            disabled={state === "pending"}
            className={buttonClasses({ variant: "ghost" })}
          >
            {text.cancel}
          </button>
        </div>
      )}

      {state === "reauth" && (
        <div className="space-y-3">
          <p role="alert" className="leading-relaxed text-ink-2">
            {text.reauth}
          </p>
          <button type="button" onClick={signOutToSignInAgain} className={buttonClasses()}>
            {text.reauthButton}
          </button>
        </div>
      )}

      {state === "error" && (
        <p role="alert" className="text-sm text-ink-2">
          {text.error}
        </p>
      )}
    </section>
  );
}
