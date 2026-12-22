// The learner's name as the site keeps it, for both the sign-up form (src/lib/auth.ts) and the profile editor
// (src/lib/learning/actions.ts): it shows on the public congratulation page.

export const NAME_MAX = 60;

/** One line of plain text: spaces collapsed, control characters and broken emoji halves (which Postgres refuses) out. */
function plainText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/(?!\s)[\p{Cc}\p{Cs}]/gu, "").replace(/\s+/g, " ").trim();
}

/** Trimmed, inner spaces collapsed, 1 to NAME_MAX characters; null when it isn't. */
export function cleanName(value: unknown): string | null {
  const name = plainText(value);
  return name.length > 0 && name.length <= NAME_MAX ? name : null;
}

/**
 * The name a new account gets, from any way of signing up. Never refused, since a long Google or Facebook name must not
 * block signing in: cut to length between whole characters, or the email's first part when it is empty.
 */
export function newAccountName(value: unknown, email: string): string {
  for (const candidate of [value, email.split("@")[0]]) {
    let name = "";
    for (const character of plainText(candidate)) {
      if (name.length + character.length > NAME_MAX) break;
      name += character;
    }
    if (name.trim()) return name.trim();
  }
  return "—";
}
