// Who may open the owner's dashboard: the accounts whose confirmed email is in OWNER_EMAILS (comma-separated, a Vercel
// environment variable). Not in the code, because the repository is public; without it nobody is the owner.
import "server-only";

export const OWNER_EMAILS = (process.env.OWNER_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export function isOwnerEmail(email: string, confirmed: boolean): boolean {
  return confirmed && OWNER_EMAILS.includes(email.toLowerCase());
}
