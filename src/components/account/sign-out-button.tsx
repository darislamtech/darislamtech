"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { forgetAccount } from "@/components/layout/remembered-account";
import { buttonClasses } from "@/components/ui";

export function SignOutButton({ label, errorLabel }: { label: string; errorLabel: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "pending" | "error">("idle");

  async function signOut() {
    setState("pending");
    const { error } = await authClient.signOut();
    if (error) {
      setState("error");
      return;
    }
    forgetAccount();
    // Re-render the account page on the server, now without a session.
    router.refresh();
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={signOut}
        disabled={state === "pending"}
        className={buttonClasses({ variant: "secondary" })}
      >
        {label}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-ink-2">
          {errorLabel}
        </p>
      )}
    </div>
  );
}
