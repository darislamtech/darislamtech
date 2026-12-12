import { getCurrentUser } from "@/lib/current-user";
import type { Dictionary } from "@/i18n/dictionaries";
import { DeleteAccount } from "./delete-account";
import { SignInButton } from "./sign-in-button";
import { SignOutButton } from "./sign-out-button";

/**
 * The account page's body: Google sign-in for a visitor, or the learner's name and email with sign-out and delete.
 * Reads the session, so the page renders it behind a <Suspense> boundary.
 */
export async function AccountPanel({
  text,
  returnTo,
  signInFailed,
}: {
  text: Dictionary["account"];
  returnTo: string;
  signInFailed: boolean;
}) {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="space-y-6">
        <div className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">{text.signedOut.title}</h2>
          <p className="leading-relaxed text-ink-2">{text.signedOut.body}</p>
        </div>
        {signInFailed && (
          <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger-ink">
            {text.signInFailed}
          </p>
        )}
        <SignInButton
          returnTo={returnTo}
          label={text.signIn}
          pendingLabel={text.signingIn}
          errorLabel={text.error}
        />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <section aria-labelledby="account-details-title" className="space-y-5">
        <h2 id="account-details-title" className="font-display text-xl font-semibold text-ink sm:text-2xl">
          {text.signedIn.title}
        </h2>
        <dl className="space-y-3 rounded-3xl border border-line bg-surface p-6 shadow-panel">
          <div>
            <dt className="text-sm text-muted">{text.signedIn.name}</dt>
            <dd className="font-semibold text-ink">{user.name}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{text.signedIn.email}</dt>
            <dd className="font-semibold break-all text-ink">
              <bdi dir="ltr">{user.email}</bdi>
            </dd>
          </div>
        </dl>
        <SignOutButton label={text.signOut} errorLabel={text.error} />
      </section>
      <div className="border-t border-line pt-8">
        <DeleteAccount returnTo={returnTo} text={{ ...text.deleteAccount, error: text.error }} />
      </div>
    </div>
  );
}
