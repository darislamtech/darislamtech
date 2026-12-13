// The signed-in learner, read from the session cookie on the server. Pages read the learner only through this, and
// only the fields they show leave the server. Reads the request, so callers sit behind a <Suspense> boundary.
import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";

export type CurrentUser = { name: string; email: string };

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  return session ? { name: session.user.name, email: session.user.email } : null;
}
