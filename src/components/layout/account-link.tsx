"use client";

import Link from "next/link";
import { UserRound } from "lucide-react";
import { Avatar } from "@/components/account/avatar";
import { buttonClasses, type ButtonSize } from "@/components/ui";
import { isAvatar } from "@/content/avatars";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/cn";

export type AccountLabels = { signIn: string; account: string };

type AccountLinkProps = {
  href: string;
  labels: AccountLabels;
  size: ButtonSize;
  className?: string;
  onClick?: () => void;
};

/**
 * The way to the account page: «تسجيل الدخول» for a visitor, the learner's picture and name once signed in (owner,
 * 2026-12-22). The session is read in the browser, so the pages themselves stay static: it says «تسجيل الدخول» until
 * the answer arrives.
 */
export function AccountLink({ href, labels, size, className, onClick }: AccountLinkProps) {
  const learner = authClient.useSession().data?.user;

  if (!learner) {
    return (
      <Link href={href} onClick={onClick} className={buttonClasses({ size, className })}>
        <UserRound aria-hidden="true" className={size === "sm" ? "size-4" : "size-5"} />
        {labels.signIn}
      </Link>
    );
  }

  const avatar = "avatar" in learner && isAvatar(learner.avatar) ? learner.avatar : null;
  return (
    <Link
      href={href}
      onClick={onClick}
      title={labels.account}
      aria-label={`${labels.account}: ${learner.name}`}
      className={buttonClasses({ variant: "secondary", size, className: cn(size === "sm" && "ps-1", className) })}
    >
      <Avatar avatar={avatar} name={learner.name} className={size === "sm" ? "size-7 text-sm" : "size-8 text-base"} />
      <bdi className={cn("truncate", size === "sm" && "max-w-28")}>{learner.name}</bdi>
    </Link>
  );
}
