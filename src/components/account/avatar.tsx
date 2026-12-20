import type { AvatarId } from "@/content/avatars";
import { cn } from "@/lib/cn";

// The account pictures (src/content/avatars.ts): small nature scenes and a pattern, with no living beings. They are
// pictures, so they keep the same colors in both themes, drawn from the primitive palette in globals.css.

const scenes: Record<AvatarId, React.ReactNode> = {
  crescent: (
    <>
      <rect width="64" height="64" className="fill-lapis-900" />
      <circle cx="30" cy="30" r="14" className="fill-gold-200" />
      <circle cx="36" cy="25" r="12" className="fill-lapis-900" />
      <path d="M46 14l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z" className="fill-gold-300" />
      <circle cx="16" cy="48" r="1.4" className="fill-gold-200" />
      <circle cx="50" cy="44" r="1.1" className="fill-gold-200" />
      <circle cx="22" cy="14" r="1" className="fill-gold-200" />
    </>
  ),
  palm: (
    <>
      <rect width="64" height="64" className="fill-gold-100" />
      <circle cx="46" cy="18" r="8" className="fill-gold-300" />
      <rect y="50" width="64" height="14" className="fill-gold-200" />
      <path d="M31 52c1-10 1-18 0-26h3c1 8 1 16 0 26z" className="fill-gold-700" />
      <path
        d="M32 26c-6-6-14-6-18-2 6-1 11 0 18 2zm0 0c6-6 14-6 18-2-6-1-11 0-18 2zm0 0c-3-7-10-11-15-9 5 1 10 4 15 9zm0 0c3-7 10-11 15-9-5 1-10 4-15 9z"
        className="fill-emerald-600"
      />
    </>
  ),
  mountains: (
    <>
      <rect width="64" height="64" className="fill-lapis-100" />
      <circle cx="44" cy="20" r="7" className="fill-gold-300" />
      <path d="M0 52l18-24 12 14 10-12 24 22v12H0z" className="fill-emerald-700" />
      <path d="M18 28l5 7-5-2-4 3z" className="fill-sand-50" />
      <path d="M0 58l20-10 16 6 14-6 14 8v8H0z" className="fill-emerald-500" />
    </>
  ),
  sea: (
    <>
      <rect width="64" height="64" className="fill-lapis-200" />
      <circle cx="32" cy="34" r="12" className="fill-madder-300" />
      <rect y="36" width="64" height="28" className="fill-lapis-600" />
      <path d="M0 42c6 0 6-3 12-3s6 3 12 3 6-3 12-3 6 3 12 3 6-3 16-3v4H0z" className="fill-lapis-400" />
      <path d="M0 52c6 0 6-3 12-3s6 3 12 3 6-3 12-3 6 3 12 3 6-3 16-3v4H0z" className="fill-lapis-500" />
    </>
  ),
  dunes: (
    <>
      <rect width="64" height="64" className="fill-madder-100" />
      <circle cx="20" cy="22" r="7" className="fill-gold-300" />
      <path d="M0 44c14-10 26-10 40 0s18 6 24 2v18H0z" className="fill-gold-300" />
      <path d="M0 54c12-6 22-6 34 0s20 4 30-2v12H0z" className="fill-gold-500" />
    </>
  ),
  flower: (
    <>
      <rect width="64" height="64" className="fill-emerald-100" />
      <path d="M31 36h2v20h-2z" className="fill-emerald-600" />
      <path d="M32 50c-6-1-10-5-11-10 6 1 10 5 11 10zm0-4c5-1 9-4 10-9-5 1-9 4-10 9z" className="fill-emerald-500" />
      <g className="fill-madder-300">
        <circle cx="32" cy="18" r="6" />
        <circle cx="41" cy="25" r="6" />
        <circle cx="37" cy="35" r="6" />
        <circle cx="27" cy="35" r="6" />
        <circle cx="23" cy="25" r="6" />
      </g>
      <circle cx="32" cy="27" r="5" className="fill-gold-300" />
    </>
  ),
  tree: (
    <>
      <rect width="64" height="64" className="fill-lapis-50" />
      <rect y="52" width="64" height="12" className="fill-emerald-300" />
      <path d="M30 34h4v20h-4z" className="fill-gold-700" />
      <circle cx="32" cy="26" r="14" className="fill-emerald-600" />
      <circle cx="24" cy="32" r="9" className="fill-emerald-500" />
      <circle cx="40" cy="32" r="9" className="fill-emerald-500" />
    </>
  ),
  star: (
    <>
      <rect width="64" height="64" className="fill-emerald-800" />
      <g transform="translate(32 32)">
        <rect x="-15" y="-15" width="30" height="30" className="fill-gold-300" />
        <rect x="-15" y="-15" width="30" height="30" transform="rotate(45)" className="fill-gold-300" />
        <rect x="-9" y="-9" width="18" height="18" className="fill-emerald-800" />
        <rect x="-9" y="-9" width="18" height="18" transform="rotate(45)" className="fill-emerald-800" />
        <circle r="5" className="fill-gold-200" />
      </g>
    </>
  ),
};

/** A learner's picture: the avatar they picked, or the first letter of their name on a soft circle. */
export function Avatar({ avatar, name, className }: { avatar: AvatarId | null; name: string; className?: string }) {
  if (avatar) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-12 shrink-0 rounded-full", className)}>
        {scenes[avatar]}
      </svg>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-tone-mint-soft font-display text-xl font-semibold text-tone-mint",
        className,
      )}
    >
      {Array.from(name.trim())[0] ?? "؟"}
    </span>
  );
}
