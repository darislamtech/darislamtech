"use client";

import { useState } from "react";
import { avatarIds, avatarLabels, type AvatarId } from "@/content/avatars";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { authClient } from "@/lib/auth-client";
import { updateProfile } from "@/lib/learning/actions";
import { buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";
import { Avatar } from "./avatar";

/** The learner's picture, name and email, with a form to change the name and pick a picture from ours. */
export function ProfileEditor({
  name,
  email,
  avatar,
  locale,
  text,
}: {
  name: string;
  email: string;
  avatar: AvatarId | null;
  locale: Locale;
  text: Dictionary["account"];
}) {
  const { refetch: refreshHeader } = authClient.useSession();
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(name);
  const [draftAvatar, setDraftAvatar] = useState<AvatarId | null>(avatar);
  const [state, setState] = useState<"idle" | "pending" | "invalid" | "error">("idle");

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("pending");
    const result = await updateProfile(draftName, draftAvatar).catch(() => ({ ok: false, error: "failed" }) as const);
    if (result.ok) {
      setState("idle");
      setEditing(false);
      void refreshHeader();
    } else setState(result.error === "invalid" ? "invalid" : "error");
  }

  if (!editing) {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-4 rounded-3xl border border-line bg-surface p-5 shadow-panel sm:p-6">
          <Avatar avatar={avatar} name={name} className="size-16 text-2xl" />
          <div className="min-w-0">
            <p className="font-display text-xl font-semibold break-words text-ink">{name}</p>
            <p className="text-sm break-all text-muted">
              <bdi dir="ltr">{email}</bdi>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setDraftName(name);
            setDraftAvatar(avatar);
            setState("idle");
            setEditing(true);
          }}
          className={buttonClasses({ variant: "secondary" })}
        >
          {text.profile.edit}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={save} className="space-y-5 rounded-3xl border border-line bg-surface p-5 shadow-panel sm:p-6">
      <label className="block text-sm font-semibold text-ink">
        {text.form.name}
        <input
          value={draftName}
          onChange={(event) => setDraftName(event.target.value)}
          required
          maxLength={60}
          autoComplete="name"
          className="mt-1.5 block h-12 w-full rounded-2xl border border-line-strong bg-surface px-4 text-ink focus:border-primary focus:outline-none"
        />
        <span className="mt-1.5 block font-normal text-muted">{text.profile.nameHint}</span>
      </label>

      <fieldset>
        <legend className="text-sm font-semibold text-ink">{text.profile.avatar}</legend>
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {[null, ...avatarIds].map((id) => (
            <label
              key={id ?? "letter"}
              className={cn(
                "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-line p-3 text-center text-xs text-ink-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary",
                draftAvatar === id && "border-primary bg-surface-2 text-ink",
              )}
            >
              <input
                type="radio"
                name="avatar"
                className="sr-only"
                checked={draftAvatar === id}
                onChange={() => setDraftAvatar(id)}
              />
              <Avatar avatar={id} name={draftName || name} className="size-14" />
              {id ? avatarLabels[id][locale] : text.profile.noAvatar}
            </label>
          ))}
        </div>
      </fieldset>

      {(state === "invalid" || state === "error") && (
        <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger-ink">
          {state === "invalid" ? text.profile.invalidName : text.error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={state === "pending"} className={buttonClasses()}>
          {state === "pending" ? text.profile.saving : text.profile.save}
        </button>
        <button
          type="button"
          onClick={() => setEditing(false)}
          disabled={state === "pending"}
          className={buttonClasses({ variant: "ghost" })}
        >
          {text.profile.cancel}
        </button>
      </div>
    </form>
  );
}
