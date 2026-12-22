import type { Localized } from "./types";

// The pictures a learner can pick for their account: nature scenes and patterns (owner, 2026-12-20), plus short dhikr
// and cartoon people without facial features, eyes included (owner, 2026-12-22). We never keep the Google or Facebook
// photo. The drawings are in components/account/avatar.tsx.

export const avatarIds = [
  "crescent",
  "palm",
  "mountains",
  "sea",
  "dunes",
  "flower",
  "tree",
  "star",
  "subhanallah",
  "alhamdulillah",
  "allahu-akbar",
  "allahumma",
  "niqab-black",
  "niqab-navy",
  "man-kufi",
  "man-ghutra",
  "man-hoodie",
] as const;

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
  subhanallah: { ar: "سبحان الله", en: "Subhan Allah" },
  alhamdulillah: { ar: "الحمد لله", en: "Alhamdu lillah" },
  "allahu-akbar": { ar: "الله أكبر", en: "Allahu Akbar" },
  allahumma: { ar: "اللهم صلّ على محمد", en: "Blessings on the Prophet" },
  "niqab-black": { ar: "نقاب أسود", en: "Black niqab" },
  "niqab-navy": { ar: "نقاب كحلي", en: "Navy niqab" },
  "man-kufi": { ar: "طاقية ولحية", en: "Kufi and beard" },
  "man-ghutra": { ar: "غترة وعقال", en: "Ghutra and agal" },
  "man-hoodie": { ar: "شاب بهودي", en: "Young man in a hoodie" },
};

export function isAvatar(value: unknown): value is AvatarId {
  return typeof value === "string" && (avatarIds as readonly string[]).includes(value);
}
