// The signed-in learner, read from the session cookie on the server. Pages and server actions read the learner only
// through this, and only the fields a page shows leave the server. Reads the request, so pages call it behind a
// <Suspense> boundary.
import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "./auth";
import { isOwnerEmail } from "./owner";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  /** The site's owner, who may open the dashboard. */
  isOwner: boolean;
};

/** Once per request, however many parts of the page ask. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  const { id, name, email, emailVerified, avatar } = session.user;
  return { id, name, email, avatar: avatar ?? null, isOwner: isOwnerEmail(email, emailVerified) };
});
