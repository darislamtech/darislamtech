// The learner's name and picture, kept in this browser so the header shows them the moment a page opens, before the
// server has said who is signed in (owner, 2026-12-23). For show only: it opens nothing, and the server's answer always
// replaces it. Gone on sign-out, on deleting the account, and once the session it came from has ended.

export const REMEMBERED_ACCOUNT_KEY = "account";

export type RememberedAccount = {
  name: string;
  avatar: string | null;
  /** When the session ends (ms); after it the name isn't shown. */
  until: number;
};

export function parseRememberedAccount(saved: string | null): RememberedAccount | null {
  if (!saved) return null;
  try {
    const value: unknown = JSON.parse(saved);
    if (typeof value !== "object" || value === null) return null;
    const { name, avatar, until } = value as Record<string, unknown>;
    if (typeof name !== "string" || typeof until !== "number") return null;
    return { name, avatar: typeof avatar === "string" ? avatar : null, until };
  } catch {
    return null;
  }
}

/** What is saved, as text (so an unchanged value stays equal between renders), or null when there is nothing to show. */
export function readRememberedAccount(): string | null {
  try {
    const saved = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
    const account = parseRememberedAccount(saved);
    return account && account.until > Date.now() ? saved : null;
  } catch {
    return null;
  }
}

export function rememberAccount(account: RememberedAccount) {
  try {
    localStorage.setItem(REMEMBERED_ACCOUNT_KEY, JSON.stringify(account));
  } catch {
    // Storage can be blocked (private mode); the header then waits for the server, as on a first visit.
  }
}

export function forgetAccount() {
  try {
    localStorage.removeItem(REMEMBERED_ACCOUNT_KEY);
  } catch {
    // Nothing could have been saved either.
  }
}
