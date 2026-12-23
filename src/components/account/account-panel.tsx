import { connection } from "next/server";
import { courses } from "@/content/courses";
import { shariaFoundationSteps } from "@/content/learn";
import { isAvatar } from "@/content/avatars";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getCurrentUser } from "@/lib/current-user";
import { getCourseProgress } from "@/lib/learning/progress";
import { fill, formatNumber } from "@/lib/text";
import { CourseProgressCard } from "@/components/learn/course-progress-card";
import { ProgressBar } from "@/components/learn/progress-bar";
import { ButtonLink } from "@/components/ui";
import { DeleteAccount } from "./delete-account";
import { ProfileEditor } from "./profile-editor";
import { SignInPanel } from "./sign-in-panel";
import { SignOutButton } from "./sign-out-button";

/**
 * Better Auth's error code when a Google or Facebook sign-in meets an email sign-up that isn't confirmed yet. Someone
 * else may have made that sign-up with a password of their own, and the learner can't always tell (signing up over it
 * looks the same as a new sign-up). So the message has them sign in with their password before confirming, and set a new
 * one if it is refused.
 */
const ACCOUNT_NOT_LINKED = "account_not_linked";

/**
 * The account page's body: the ways to sign in for a visitor; for a learner, their profile, their progress in each
 * series and in the path, then sign-out and delete. Reads the session, so the page renders it behind <Suspense>.
 */
export async function AccountPanel({
  locale,
  dict,
  accountPath,
  returnTo,
  error,
}: {
  locale: Locale;
  dict: Dictionary;
  accountPath: string;
  /** Where to land after signing in: back to the lesson the learner came from, or this page. */
  returnTo: string;
  /** Better Auth's `?error=` after a failed Google or Facebook sign-in. */
  error: string | null;
}) {
  const text = dict.account;
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="space-y-6">
        <div className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">{text.signedOut.title}</h2>
          <p className="leading-relaxed text-ink-2">{text.signedOut.body}</p>
        </div>
        {error !== null && (
          <div role="alert" className="space-y-2 rounded-2xl bg-danger-soft px-4 py-3 text-sm leading-relaxed text-danger-ink">
            {(error === ACCOUNT_NOT_LINKED ? text.messages.accountNotLinked : [text.signInFailed]).map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        )}
        <SignInPanel text={text} returnTo={returnTo} accountPath={accountPath} />
      </div>
    );
  }

  await connection();
  const now = new Date();
  const progress = await Promise.all(courses.map((course) => getCourseProgress(user.id, course, now)));
  const passedSteps = new Set(courses.filter((_, index) => progress[index].passed).map((course) => course.step));
  const pathDone = shariaFoundationSteps.filter((step) => passedSteps.has(step.id)).length;
  const p = dict.progress;

  return (
    <div className="space-y-12">
      <section aria-labelledby="account-details-title" className="space-y-5">
        <h2 id="account-details-title" className="font-display text-xl font-semibold text-ink sm:text-2xl">
          {text.signedIn.title}
        </h2>
        <ProfileEditor
          name={user.name}
          email={user.email}
          avatar={isAvatar(user.avatar) ? user.avatar : null}
          locale={locale}
          text={text}
        />
        {user.isOwner && (
          <ButtonLink href={localePath(locale, "/dashboard")} variant="secondary" arrow>
            {dict.dashboard.title}
          </ButtonLink>
        )}
      </section>

      <section aria-labelledby="account-progress-title" className="space-y-5">
        <h2 id="account-progress-title" className="font-display text-xl font-semibold text-ink sm:text-2xl">
          {p.title}
        </h2>
        <div className="space-y-2 rounded-3xl border border-line bg-tone-mint-soft p-5 sm:p-6">
          <p className="font-semibold text-ink">{p.path}</p>
          <ProgressBar
            value={pathDone}
            max={shariaFoundationSteps.length}
            label={fill(p.pathCount, {
              done: formatNumber(locale, pathDone),
              total: formatNumber(locale, shariaFoundationSteps.length),
            })}
          />
          <p className="text-sm text-ink-2">{p.pathNote}</p>
        </div>
        {courses.map((course, index) => (
          <CourseProgressCard key={course.slug} course={course} progress={progress[index]} locale={locale} text={p} />
        ))}
      </section>

      <div className="space-y-8 border-t border-line pt-8">
        <SignOutButton label={text.signOut} errorLabel={text.error} />
        <DeleteAccount text={{ ...text.deleteAccount, error: text.error }} />
      </div>
    </div>
  );
}
