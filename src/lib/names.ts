// The learner's name as the site keeps it, for both the sign-up form (src/lib/auth.ts) and the profile editor
// (src/lib/learning/actions.ts): it shows on the public congratulation page.

export const NAME_MAX = 60;

/** Trimmed, inner spaces collapsed, 1 to NAME_MAX characters; null when it isn't. */
export function cleanName(value: unknown): string | null {
  const name = typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
  return name.length > 0 && name.length <= NAME_MAX ? name : null;
}
