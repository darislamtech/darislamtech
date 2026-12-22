// Better Auth in the browser: signs in and out, deletes the account, and tells the header who is signed in. Same origin
// as the site, so no base URL is needed.
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();
