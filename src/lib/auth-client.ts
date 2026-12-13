// Better Auth in the browser: starts Google sign-in, signs out and deletes the account. Same origin as the site, so
// no base URL is needed.
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();
