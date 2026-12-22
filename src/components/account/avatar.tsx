import type { AvatarId } from "@/content/avatars";
import { cn } from "@/lib/cn";

// The account pictures (src/content/avatars.ts): nature scenes, a pattern, short dhikr and people drawn without facial
// features. They are pictures, so they keep the same colors in both themes, drawn from the primitive palette in
// globals.css. The dhikr is Noto Naskh Arabic (SIL Open Font License) turned into paths, so no font has to load.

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
  subhanallah: (
    <>
      <rect width="64" height="64" className="fill-emerald-800" />
      <circle cx="32" cy="32" r="28.5" fill="none" className="stroke-gold-400" strokeWidth="1" />
      <path d="M15.2 24.1q-.8-.6-1.3-1.1q.4-.5 .7-.8q.3-.3 .5-.5q.3 .3 .6 .6q.3 .3 .6 .5q-.2 .3-.5 .6q-.3 .4-.6 .7zM14.7 32.8q-1.5 0-2.4-.9q-.8-.8-.8-2.4q0-.3 0-.6q.1-.3 .1-.7q.1-.4 .2-1l.7 .2q-.2 .8-.2 1.2q0 1.3 .6 2q.7 .7 1.8 .7q.9 0 1.8-.2q.9-.3 1.6-.8q.7-.5 1-1.1q-.6-1.3-.9-2.1q-.3-.9-.3-1.3q0-.5 .3-.8q.2-.4 .9-.8q0 .2 0 .6q.1 .3 .2 .7q.1 .4 .2 1q.1 .6 .1 1.1q.1 .5 .1 .9q0 1.1-.7 2.1q-.7 1-1.9 1.6q-.6 .3-1.2 .4q-.6 .2-1.2 .2zM25.2 28.2q-.7 0-1.2-.2q-.6-.2-.9-.5q-.3-.3-.4-.8q0-.5-.1-1.1q-.1-.6-.1-1.4q-.1-.7-.2-1.7q-.1-1-.2-2.2q0-1.3-.2-2.9q.3-.2 .6-.5q.3-.2 .6-.5q.1 1.4 .1 2.7q0 1.4 0 2.8q0 1.5 .1 3.3l.1 1.2q.4 .2 .8 .4q.5 .1 1 .1q.1 0 .1 .1l0 1.1q0 .1-.1 .1zM25 28.2q-.1 0-.1-.1l0-1.1q0-.1 .1-.1q1.7 0 2.9-.2q1.2-.2 2.2-.6q.5-.3 1-.4q.4-.2 .7-.3q-.3-.1-.6-.3q-.4-.2-.7-.5q-.7-.5-1.2-.7q-.4-.2-.9-.2q-.5 0-.9 .2q-.4 .1-1 .5q-.1-.1-.2-.3q-.1-.2-.1-.4q0-.7 .6-1.1q.6-.4 1.6-.4q.5 0 1.1 .3q.6 .2 1.3 .7q.9 .6 1.6 .9q.6 .4 1.3 .5q.3 .1 .8 .1q.5 .1 1.1 .1l-.7 1.3q-.1-.1-.4-.1q-.3 0-.7 0q-.3-.1-.5-.1q.2 .3 .4 .5q.3 .2 .6 .3q.3 .1 1 .1q.6 .1 1.6 .1q.1 0 .1 .1l0 1.1q0 .1-.1 .1q-.9 0-1.5-.1q-.7-.1-1.1-.2q-.5-.2-.8-.5q-.3-.2-.5-.5q-.3-.3-.5-.8q-.3 .1-.6 .3q-.3 .2-.6 .3q-.3 .2-.7 .4q-.6 .3-1.2 .5q-.5 .3-1.1 .4q-.6 .1-1.4 .2q-.8 0-1.9 0zM39.6 31.8q-.8-.6-1.3-1.1q.5-.5 .8-.8q.3-.3 .4-.5q.3 .3 .6 .6q.3 .3 .6 .5q-.2 .3-.5 .6q-.3 .4-.6 .7zM36.7 28.2q-.1 0-.1-.1l0-1.1q0-.1 .1-.1q1.3 0 1.9-.5q.1-.2 .4-.6q.2-.4 .7-1.3q.1-.1 .2-.2q.1-.1 .3-.1q.2 0 .5 .1q-.2 .5-.4 1q-.3 .4-.5 .9q.6 .4 1.1 .5q.5 .2 1.1 .2q.1 0 .1 .1l0 1.1q0 .1-.1 .1q-1.6 0-2.8-1q0 .1-.1 .2q-.1 .1-.2 .2q-.1 .2-.8 .4q-.7 .2-1.4 .2zM45.8 28.2q-.5 0-1.1-.2q-.7-.1-1-.3q-.3 .2-.8 .4q-.5 .1-1 .1q-.2 0-.2-.1l0-1.1q0-.1 .2-.1q.4 0 .8-.1q.3-.1 .6-.3q.2-.2 .3-.3q.1-.2 .2-.4q.2-.2 .4-.6q.1-.1 .2-.2q.2-.1 .3-.1q.3 0 .5 .1q-.3 .7-.5 1.1q-.2 .4-.3 .5q.2 .1 .6 .2q.4 .1 1 .1q.4 0 .8-.1q.3 0 .6-.1q.1-.2 .3-.6q.1-.5 .3-1q.1-.5 .2-.8q.2-.3 .3-.4q.1-.1 .4-.1q.3 0 .4 .1q-.1 .3-.3 .8q-.2 .6-.4 1.4q.6 .3 1.1 .4q.4 .2 .9 .3q.5 0 1.1 0q-.1-.2-.3-.7q-.1-.5-.3-1q-.2-.5-.3-.9q-.1-.3-.1-.5q0-.4 .3-.8q.3-.3 .8-.7q.1 .5 .3 1.2q.1 .7 .3 1.4q.1 .7 .1 1.2q0 .2-.1 .6q-.1 .4-.3 .9q-.1 .4-.3 .7q-1.1 0-1.9-.2q-.9-.1-1.8-.5q-.1 .1-.1 .2q-.1 .2-.5 .3q-.4 .1-.8 .1q-.5 .1-.9 .1zM29.9 47.6q-1 0-1.7-.4q-.6-.4-.7-1.1l-.1-.4l-.6 1.2q-.7-.1-1-.1q-.4-.1-.6-.1q-.2-.1-.5-.2q-.3-.1-.7-.3q-.4-.2-.7-.5q-.2-.2-.2-.4q0-.2 .1-.5q.1-.3 .2-.7q.2-.3 .3-.5q.1-.2 .4-.5q.5-.4 1.2-.9q.7-.4 1.4-.7l0-.5q.2-.2 .4-.4q.2-.1 .4-.2q.2-.2 .5-.3q0 1.4 0 2.8q.1 1.5 .1 2.9q.8 .4 1.8 .4q.2 0 .2 .2l0 1q0 .2-.2 .2zM27.4 45.5q-.1-.7-.3-1.4q-.1-.8-.2-1.5q-2.1 .7-3 1.9q.5 .4 1 .6q.6 .2 1.2 .3q.3 0 .6 0q.3 .1 .7 .1zM29.8 47.6q-.1 0-.1-.2l0-1q0-.2 .1-.2q.5 0 1-.1q.5-.1 .9-.3q-.1-.9-.2-2.6q-.2-1.7-.3-4.1q-.1-.6-.1-1.1q-.1-.6-.1-1.2q.3-.3 .5-.5q.3-.3 .7-.5q0 .8 0 1.9q.1 1.1 .1 2.5q0 1.4 .1 3.2q0 .6 0 1.2q0 .6 0 1.2q.8 .4 1.8 .4q.2 0 .2 .2l0 1q0 .2-.2 .2q-1.2 0-2-.7q-.6 .4-1.1 .5q-.5 .2-1.3 .2zM34.1 47.6q-.2 0-.2-.2l0-1q0-.2 .2-.2q1 0 1.9-.4q0-.7-.1-1.3q0-.7-.1-1.3q-.1-1.7-.3-3.3q-.2-1.6-.3-3.1q.2-.3 .5-.5q.3-.3 .6-.5q.1 1 .1 2.2q.1 1.2 .2 2.8q.1 1.3 .1 2.4q.1 1.1 .1 2q0 .3-.2 .8q-.2 .5-.4 1q-.2 .3-.7 .4q-.5 .2-1.4 .2zM39.6 47.6q0-1.6 0-3q-.1-1.4-.1-2.7q-.1-1.2-.1-2.4q-.1-1.1-.2-2.1q-.1-.5 0-.8q.1-.3 .4-.5q.3-.2 .7-.3q.1 .3 .3 .9q.1 .6 .3 1.2l-.4 .4q0 1.3 .1 2.7q0 1.3 0 2.9q-.1 1.6-.1 3.5z" className="fill-gold-200 stroke-gold-200" strokeWidth=".9" strokeLinejoin="round" />
    </>
  ),
  alhamdulillah: (
    <>
      <rect width="64" height="64" className="fill-lapis-900" />
      <circle cx="32" cy="32" r="28.5" fill="none" className="stroke-gold-400" strokeWidth="1" />
      <path d="M14.1 30.5q-2.6 0-2.6-1.3q0-.4 .1-.7q.1-.3 .3-.5q.5 .4 1.2 .7q.7 .2 1.7 .2q.7 0 1.4-.1q.8-.2 1.6-.4q-.6-.9-1-2q-.4-1-.7-1.8q-.3-.8-.3-1.2q0-.6 .3-.9q.3-.4 .9-.5q.5 1.8 1 3.3q.5 1.4 1.2 2.5q.4 .6 .9 .8q.4 .3 1 .3q.2 0 .2 .1l0 1.3q0 .2-.2 .2q-.8 0-1.5-.3q-.6-.3-1.1-.8q-2 1.1-4.4 1.1zM27.7 30.5q-1 0-1.9-.2q-1-.1-1.8-.4q-1 .3-1.7 .5q-.7 .1-1.3 .1q-.2 0-.2-.2l0-1.3q0-.1 .2-.1q.3 0 .7-.1q.3-.1 .7-.1q-.1-.2-.2-.4q0-.1 0-.3q0-.6 .3-1.4q.3-.7 .8-1.4q.5-.8 1.1-1.2q1-.8 1.8-.8q.4 0 .7 .4q.2 .4 .5 1.1q.2 .3 .3 .6q.1 .4 .3 .7q.2 .8 .5 1.4q.3 .6 .7 1q.3 .5 .8 .5q.2 0 .2 .2l0 1.2q0 .2-.2 .2q-1.1 0-2-.9zM27.6 29q-.5-.7-.8-1.8q-.4-1.1-.5-2.3q-.6 .2-1.2 .7q-.6 .4-1.1 1q-.4 .5-.7 1q.7 .5 1.8 .9q1.1 .4 2.5 .5zM29.8 30.5q-.1 0-.1-.2l0-1.3q0-.1 .1-.1q2 0 3.5-.3q1.5-.2 2.7-.7q.7-.3 1.2-.5q.6-.2 .9-.3q-.4-.2-.8-.4q-.4-.3-.8-.6q-.9-.6-1.4-.8q-.6-.3-1.1-.3q-.7 0-1.1 .2q-.5 .2-1.3 .6q-.1-.1-.2-.3q-.1-.2-.1-.5q0-.8 .7-1.3q.7-.5 1.9-.5q.7 0 1.4 .3q.7 .2 1.6 .9q1.1 .7 1.9 1.1q.8 .4 1.6 .6q.4 .1 1 .1q.6 .1 1.4 .1l-.9 1.6q-.2 0-.5-.1q-.4 0-.8 0q-.4-.1-.6-.1q.2 .4 .5 .6q.2 .3 .7 .4q.4 .1 1.1 .1q.8 .1 2 .1q.2 0 .2 .1l0 1.3q0 .2-.2 .2q-1.1 0-1.8-.1q-.8-.1-1.4-.3q-.6-.2-1-.6q-.3-.2-.6-.6q-.2-.4-.5-1q-.4 .2-.8 .4q-.4 .2-.8 .4q-.3 .2-.7 .4q-.8 .4-1.5 .7q-.7 .3-1.4 .4q-.8 .2-1.7 .2q-.9 .1-2.3 .1zM44.1 30.5q-.2 0-.2-.2l0-1.3q0-.1 .2-.1q1.3 0 2.4-.6q-.1-.8-.1-1.6q-.1-.8-.2-1.6q-.2-2-.4-4q-.1-1.9-.4-3.8q.3-.3 .7-.6q.3-.3 .7-.6q.1 1.2 .2 2.7q.1 1.5 .2 3.4q.1 1.5 .2 2.9q0 1.4 0 2.5q0 .4-.2 1q-.2 .6-.5 1.2q-.2 .3-.9 .5q-.6 .2-1.7 .2zM50.9 30.5q0-1.9-.1-3.6q0-1.7-.1-3.3q-.1-1.6-.1-3q-.1-1.3-.3-2.6q0-.6 .1-1q.1-.3 .5-.6q.3-.2 .9-.3q0 .4 .2 1.1q.2 .7 .5 1.4l-.6 .5q.1 1.6 .1 3.3q.1 1.7 0 3.6q0 1.9-.1 4.3zM32 47.9q-1.3 0-2.1-.5q-.8-.5-.9-1.4l-.1-.4l-.8 1.5q-.7-.1-1.2-.2q-.4 0-.7-.1q-.3-.1-.6-.2q-.4-.2-.8-.4q-.5-.3-.8-.5q-.4-.3-.4-.6q0-.2 .1-.6q.2-.4 .4-.8q.2-.4 .3-.6q.2-.3 .5-.7q.6-.5 1.4-1q.9-.6 1.8-1l-.1-.5q.3-.3 .5-.5q.3-.2 .6-.3q.2-.2 .5-.4q0 1.8 .1 3.5q.1 1.8 .1 3.5q1 .6 2.2 .6q.2 0 .2 .2l0 1.2q0 .2-.2 .2zM28.9 45.3q-.2-.8-.3-1.7q-.1-.9-.3-1.8q-2.5 .9-3.6 2.3q.5 .5 1.2 .8q.7 .2 1.4 .3q.4 .1 .8 .1q.4 0 .8 0zM31.9 47.9q-.2 0-.2-.2l0-1.2q0-.2 .2-.2q.6 0 1.2-.2q.5-.1 1.1-.4q-.1-1.1-.3-3.2q-.2-2-.4-4.9q0-.7-.1-1.5q0-.7-.1-1.4q.3-.3 .7-.6q.3-.3 .8-.6q0 1 0 2.3q.1 1.4 .1 3.1q.1 1.8 .1 3.9q0 .7 0 1.4q0 .8 .1 1.5q.9 .6 2.2 .6q.2 0 .2 .2l0 1.2q0 .2-.2 .2q-1.6 0-2.5-.8q-.8 .5-1.4 .7q-.6 .1-1.5 .1zM37.1 47.9q-.2 0-.2-.2l0-1.2q0-.2 .2-.2q1.3 0 2.4-.6q-.1-.8-.1-1.6q-.1-.8-.2-1.6q-.2-2-.4-3.9q-.2-2-.4-3.9q.3-.3 .7-.6q.3-.3 .7-.6q.1 1.2 .2 2.7q.1 1.5 .2 3.4q.1 1.6 .1 2.9q.1 1.4 .1 2.5q0 .4-.2 1q-.2 .6-.5 1.2q-.2 .3-.9 .5q-.6 .2-1.7 .2z" className="fill-gold-200 stroke-gold-200" strokeWidth=".9" strokeLinejoin="round" />
    </>
  ),
  "allahu-akbar": (
    <>
      <rect width="64" height="64" className="fill-gold-100" />
      <circle cx="32" cy="32" r="28.5" fill="none" className="stroke-gold-500" strokeWidth="1" />
      <path d="M29.5 25.7q-1.3 0-2-.5q-.8-.5-1-1.3l-.1-.5l-.7 1.5q-.8-.1-1.2-.2q-.4 0-.7-.1q-.3-.1-.6-.2q-.4-.2-.8-.4q-.5-.2-.8-.5q-.4-.3-.4-.6q0-.2 .2-.5q.1-.4 .3-.8q.2-.4 .3-.6q.2-.3 .5-.7q.6-.5 1.4-1.1q.9-.5 1.8-.9l-.1-.5q.2-.3 .5-.5q.2-.1 .5-.3q.3-.2 .5-.3q.1 1.7 .1 3.4q.1 1.7 .1 3.4q1 .6 2.2 .6q.2 0 .2 .2l0 1.2q0 .2-.2 .2zM26.4 23.2q-.1-.9-.3-1.7q-.1-.9-.2-1.8q-2.6 .9-3.6 2.2q.5 .5 1.2 .8q.7 .3 1.4 .4q.4 0 .7 0q.4 0 .8 .1zM29.3 25.7q-.1 0-.1-.2l0-1.2q0-.2 .1-.2q.7 0 1.2-.1q.6-.2 1.2-.4q-.2-1.2-.3-3.2q-.2-2-.4-4.9q-.1-.7-.1-1.4q-.1-.7-.1-1.4q.3-.3 .7-.6q.3-.3 .7-.6q0 1 .1 2.3q0 1.3 .1 3.1q0 1.7 0 3.7q0 .7 .1 1.5q0 .7 0 1.4q1 .6 2.2 .6q.2 0 .2 .2l0 1.2q0 .2-.2 .2q-1.5 0-2.4-.8q-.8 .5-1.4 .7q-.6 .1-1.6 .1zM34.5 25.7q-.2 0-.2-.2l0-1.2q0-.2 .2-.2q1.3 0 2.4-.6q-.1-.8-.2-1.6q0-.7-.1-1.5q-.2-2-.4-3.9q-.2-1.9-.4-3.8q.3-.3 .7-.6q.3-.3 .7-.6q.1 1.1 .2 2.6q0 1.5 .2 3.4q.1 1.5 .1 2.9q.1 1.3 .1 2.5q0 .3-.2 .9q-.2 .6-.6 1.2q-.2 .3-.8 .5q-.6 .2-1.7 .2zM41.2 25.7q0-1.9 0-3.5q-.1-1.7-.2-3.3q-.1-1.5-.1-2.9q-.1-1.4-.2-2.6q-.1-.6 0-1q.1-.3 .5-.6q.3-.2 .9-.3q0 .4 .2 1.1q.2 .7 .5 1.4l-.6 .5q.1 1.6 .1 3.2q.1 1.7 0 3.6q0 1.9-.1 4.2zM20.9 52.5q-.4 0-.9-.2q-.5-.2-1-.5q-.6-.3-.9-.5l.3-.7q.6 .1 1.1 .1q.5 .1 .9 .1q1.6 0 2.7-.9q1.1-1 1.7-2.8q-.1-.3-.3-.7q-.1-.3-.3-.6q-.5-.8-.7-1.4q-.3-.6-.5-1q-.2-.5-.2-1q0-.5 .3-.9q.3-.3 .9-.6q.1 .3 .2 .6q.1 .4 .2 .7q.4 .9 .6 1.5q.2 .7 .3 1.1q.1 .4 .2 .7q.1 .3 .1 .6q.7 .4 1.7 .4q.1 0 .1 .2l0 1.3q0 .1-.1 .1q-1 0-1.8-.5q-.2 1.5-.9 2.6q-.6 1.1-1.6 1.7q-1 .6-2.1 .6zM30.5 52.5q-.9-.7-1.5-1.4q.5-.5 .9-.9q.3-.4 .6-.6q.3 .3 .6 .7q.4 .3 .8 .7q-.3 .3-.6 .7q-.4 .4-.8 .8zM27.1 48.1q-.2 0-.2-.1l0-1.3q0-.2 .2-.2q1.5 0 2.2-.6q.2-.1 .5-.6q.3-.5 .8-1.6q.1-.2 .3-.3q.2-.1 .4-.1q.2 0 .5 .2q-.2 .5-.5 1.1q-.2 .6-.5 1.1q.7 .5 1.3 .7q.6 .1 1.3 .1q.2 0 .2 .2l0 1.3q0 .1-.2 .1q-1.9 0-3.3-1.2q-.1 .1-.2 .2q-.1 .2-.2 .3q-.2 .2-1 .5q-.8 .2-1.6 .2zM33.3 48.1q-.2 0-.2-.1l0-1.3q0-.2 .2-.2q1.4 0 2.5-.1q1.1-.2 2-.4q.4-.1 .8-.3q.5-.2 .9-.4q-.2-.6-.6-1.2q-.3-.5-.9-1q-.5-.5-1.2-1q-.8-.5-1.7-1q-.3 .1-.6 .1q-.5 0-.9-.4q-.3-.4-.3-1q0-.2 0-.5q.1-.4 .2-.7q.1-.3 .2-.5q0-.3 .1-.3q1.4-.7 2.5-1.2q1-.5 1.8-.9q.9-.4 1.6-.7q.8-.4 1.6-.7q.4 .3 .4 .8q0 .5-.3 .8q-.2 .2-.7 .4q-1.4 .6-2.6 1.2q-1.2 .5-2.3 .9q-1 .5-1.8 .9q1.6 .4 3.1 1.3q1.5 .9 2.4 2q.8 1.1 .8 2.1q0 1.7-1.8 2.6q-.9 .4-2.2 .6q-1.3 .2-3 .2zM42.8 32.1l1-.5q-.9-.2-.9-1q0-.5 .3-.9q.2-.4 .6-.7q.5-.3 .9-.3q.9 0 .9 .9q0 .4-.2 .7l-.4-.2l0-.1q0-.1-.1-.2q-.1-.1-.2-.1q-.4 0-.7 .3q-.3 .3-.4 .6q.4 .5 1.1 .5q.3 0 .5 0q.3 0 .7-.1l0 .9q-.7 .2-1.2 .3q-.5 .2-.9 .4q-.4 .2-.9 .4zM44.2 48.1q0-1.8 0-3.5q-.1-1.7-.2-3.3q0-1.5-.1-2.9q-.1-1.3-.2-2.6q-.1-.5 0-.9q.2-.4 .5-.6q.3-.3 .9-.4q.1 .4 .3 1.1q.2 .7 .4 1.5l-.6 .4q.1 1.6 .2 3.3q0 1.6 0 3.5q-.1 1.9-.2 4.3z" className="fill-emerald-800 stroke-emerald-800" strokeWidth=".9" strokeLinejoin="round" />
    </>
  ),
  "niqab-black": (
    <>
      <rect width="64" height="64" className="fill-madder-100" />
      <path d="M4 66c1-13 9-18 28-18s27 5 28 18z" className="fill-sand-950" />
      <path d="M32 8c-11.5 0-17 8-17 19 0 10-3 19-8 27 7 6 43 6 50 0-5-8-8-17-8-27 0-11-5.5-19-17-19z" className="fill-sand-900" />
      <path d="M20.5 27c5-4.5 18-4.5 23 0 .3 2 .2 4-.3 6H20.8c-.5-2-.6-4-.3-6z" className="fill-gold-200" />
      <path d="M20 31c6 2.6 18 2.6 24 0 .5 9 2 15 5 20.5-9 4-25 4-34 0 3-5.5 4.5-11.5 5-20.5z" className="fill-sand-800" />
      <path d="M20 28.5c3-6 21-6 24 0-.6-6.5-5-9.5-12-9.5s-11.4 3-12 9.5z" className="fill-sand-800" />
      <path d="M27 38c-.5 5-1.6 9-3 13M37 38c.5 5 1.6 9 3 13" fill="none" className="stroke-sand-950" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  "niqab-navy": (
    <>
      <rect width="64" height="64" className="fill-gold-200" />
      <path d="M4 66c1-13 9-18 28-18s27 5 28 18z" className="fill-lapis-900" />
      <path d="M32 8c-11.5 0-17 8-17 19 0 10-3 19-8 27 7 6 43 6 50 0-5-8-8-17-8-27 0-11-5.5-19-17-19z" className="fill-lapis-800" />
      <path d="M20.5 27c5-4.5 18-4.5 23 0 .3 2 .2 4-.3 6H20.8c-.5-2-.6-4-.3-6z" className="fill-gold-200" />
      <path d="M20 31c6 2.6 18 2.6 24 0 .5 9 2 15 5 20.5-9 4-25 4-34 0 3-5.5 4.5-11.5 5-20.5z" className="fill-lapis-700" />
      <path d="M20 28.5c3-6 21-6 24 0-.6-6.5-5-9.5-12-9.5s-11.4 3-12 9.5z" className="fill-lapis-700" />
      <path d="M27 38c-.5 5-1.6 9-3 13M37 38c.5 5 1.6 9 3 13" fill="none" className="stroke-lapis-900" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  "man-kufi": (
    <>
      <rect width="64" height="64" className="fill-emerald-200" />
      <path d="M5 66c1-13 10-18 27-18s26 5 27 18z" className="fill-sand-50" />
      <path d="M26 40h12v9c-2 4-10 4-12 0z" className="fill-gold-300" />
      <path d="M25 47l7 7 7-7 2 2-9 10-9-10z" className="fill-sand-300" />
      <path d="M31.4 56h1.2v8h-1.2z" className="fill-sand-300" />
      <path d="M19 24h26v8c0 9-6 16-13 16s-13-7-13-16z" className="fill-gold-200" />
      <path d="M18.7 28c2 1.5 3 5 4 8.5 3-2 6-2.5 9.3-2.5s6.3.5 9.3 2.5c1-3.5 2-7 4-8.5.4 12-4.3 21.5-13.3 21.5s-13.7-9.5-13.3-21.5z" className="fill-sand-900" />
      <path d="M18 26c-1-11 5-16 14-16s15 5 14 16c-8-2.5-20-2.5-28 0z" className="fill-sand-50" />
      <path d="M18 26c-.2-1.7-.2-3.2 0-4.6 8-2.5 20-2.5 28 0 .2 1.4.2 2.9 0 4.6-8-2.5-20-2.5-28 0z" className="fill-gold-400" />
    </>
  ),
  "man-ghutra": (
    <>
      <rect width="64" height="64" className="fill-lapis-300" />
      <path d="M5 66c1-13 10-18 27-18s26 5 27 18z" className="fill-sand-200" />
      <path d="M32 8c-12 0-17 8-17 18 0 12-3 20-7 28 8 4 14 4 18 2l6-6 6 6c4 2 10 2 18-2-4-8-7-16-7-28 0-10-5-18-17-18z" className="fill-sand-50" />
      <path d="M21 26c5-5 17-5 22 0v6c0 9-5 15-11 15s-11-6-11-15z" className="fill-gold-200" />
      <path d="M21 31c1.5 1 2 3 3 5 2-1.7 5-2.2 8-2.2s6 .5 8 2.2c1-2 1.5-4 3-5 .3 10-4 17.5-11 17.5s-11.3-7.5-11-17.5z" className="fill-sand-800" />
      <path d="M15.6 21c.3-1.7.7-3.2 1.3-4.5 9-4.5 21-4.5 30.2 0 .6 1.3 1 2.8 1.3 4.5-9-5-23.8-5-32.8 0z" className="fill-sand-900" />
      <path d="M16.3 18.5c9-4.7 22.4-4.7 31.4 0" fill="none" className="stroke-sand-600" strokeWidth=".7" />
      <path d="M19 30c0 10-2 17-6 25M45 30c0 10 2 17 6 25" fill="none" className="stroke-sand-300" strokeWidth="1" />
    </>
  ),
  "man-hoodie": (
    <>
      <rect width="64" height="64" className="fill-gold-300" />
      <path d="M17 50c0-7 6-10 15-10s15 3 15 10l-3 6H20z" className="fill-emerald-800" />
      <path d="M5 66c1-13 9-17 17-18 4 5 16 5 20 0 8 1 16 5 17 18z" className="fill-emerald-700" />
      <path d="M26 38h12v11c-2 4-10 4-12 0z" className="fill-gold-400" />
      <path d="M27 54v8M37 54v8" className="stroke-sand-50" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M20 22h24v9c0 8-5 14-12 14s-12-6-12-14z" className="fill-gold-200" />
      <path d="M18.5 30c-2.5-13 3-20 14-20 10 0 15.5 7 13 20-1.5-1-2-4-2.5-7-7 .5-14-.5-18-3.5-2 3-3 7-6.5 10.5z" className="fill-sand-900" />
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
