"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { Avatar } from "@/components/account/avatar";
import { buttonClasses, type ButtonSize } from "@/components/ui";
import { isAvatar } from "@/content/avatars";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/cn";
import { forgetAccount, parseRememberedAccount, readRememberedAccount, rememberAccount } from "./remembered-account";

export type AccountLabels = { signIn: string; account: string };

type AccountLinkProps = {
  href: string;
  labels: AccountLabels;
  size: ButtonSize;
  className?: string;
  onClick?: () => void;
};

// The remembered account matters only until the server answers, so there are no changes to listen for.
const subscribe = () => () => {};

/**
 * The way to the account page: «تسجيل الدخول» for a visitor, the learner's picture and name once signed in (owner,
 * 2026-12-22). The session is read in the browser, so the pages themselves stay static. Until the answer arrives it
 * shows who was signed in on this browser last (remembered-account.ts), or «تسجيل الدخول».
 */
export function AccountLink({ href, labels, size, className, onClick }: AccountLinkProps) {
  const { data, error, isPending } = authClient.useSession();
  // Undefined in the static page, which can't know.
  const remembered = useSyncExternalStore(subscribe, readRememberedAccount, () => undefined);

  const user = data?.user;
  const name = user?.name;
  const avatar = user && "avatar" in user && typeof user.avatar === "string" ? user.avatar : null;
  const until = data ? new Date(data.session.expiresAt).getTime() : 0;
  // The server said nobody is signed in (a failed request says nothing).
  const signedOut = !data && !isPending && !error;

  useEffect(() => {
    if (name !== undefined) rememberAccount({ name, avatar, until });
    else if (signedOut) forgetAccount();
  }, [name, avatar, until, signedOut]);

  const link = { href, onClick, className };
  if (name !== undefined) return <LearnerLink {...link} label={labels.account} size={size} name={name} avatar={avatar} />;

  const signIn = (
    <Link href={href} onClick={onClick} className={buttonClasses({ size, className })}>
      <UserRound aria-hidden="true" className={size === "sm" ? "size-4" : "size-5"} />
      {labels.signIn}
    </Link>
  );

  // The static page holds both, and account-script.tsx picks one before the first paint.
  if (remembered === undefined) {
    return (
      <>
        <span className="contents in-data-account:hidden">{signIn}</span>
        <span className="hidden in-data-account:contents">
          <LearnerLink {...link} label={labels.account} size={size} name={null} avatar={null} />
        </span>
      </>
    );
  }

  const last = signedOut ? null : parseRememberedAccount(remembered);
  return last ? <LearnerLink {...link} label={labels.account} size={size} name={last.name} avatar={last.avatar} /> : signIn;
}

/** The learner's picture and name; with no name yet, an empty circle and the name account-script.tsx gave to CSS. */
function LearnerLink({
  href,
  onClick,
  className,
  label,
  size,
  name,
  avatar,
}: {
  href: string;
  onClick?: () => void;
  className?: string;
  label: string;
  size: ButtonSize;
  name: string | null;
  avatar: string | null;
}) {
  const pictureSize = size === "sm" ? "size-7 text-sm" : "size-8 text-base";
  const nameClasses = cn("truncate", size === "sm" && "max-w-28");
  return (
    <Link
      href={href}
      onClick={onClick}
      title={label}
      aria-label={name === null ? label : `${label}: ${name}`}
      className={buttonClasses({ variant: "secondary", size, className: cn(size === "sm" && "ps-1", className) })}
    >
      {name === null ? (
        <>
          <span aria-hidden="true" className={cn("shrink-0 rounded-full bg-tone-mint-soft", pictureSize)} />
          <span className={cn("[unicode-bidi:plaintext] before:content-[var(--account-name)]", nameClasses)} />
        </>
      ) : (
        <>
          <Avatar avatar={isAvatar(avatar) ? avatar : null} name={name} className={pictureSize} />
          <bdi className={nameClasses}>{name}</bdi>
        </>
      )}
    </Link>
  );
}
