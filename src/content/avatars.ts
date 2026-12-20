import type { Localized } from "./types";

// The pictures a learner can pick for their account (owner, 2026-12-20): nature scenes and patterns only, with no
// living beings. We never keep the Google or Facebook photo. The drawings are in components/account/avatar.tsx.

export const avatarIds = ["crescent", "palm", "mountains", "sea", "dunes", "flower", "tree", "star"] as const;

export type AvatarId = (typeof avatarIds)[number];

export const avatarLabels: Record<AvatarId, Localized> = {
  crescent: { ar: "هلال ونجوم", en: "Crescent and stars" },
  palm: { ar: "نخلة", en: "Palm tree" },
  mountains: { ar: "جبال", en: "Mountains" },
  sea: { ar: "بحر", en: "Sea" },
  dunes: { ar: "كثبان", en: "Dunes" },
  flower: { ar: "زهرة", en: "Flower" },
  tree: { ar: "شجرة", en: "Tree" },
  star: { ar: "زخرفة", en: "Pattern" },
};

export function isAvatar(value: unknown): value is AvatarId {
  return typeof value === "string" && (avatarIds as readonly string[]).includes(value);
}
