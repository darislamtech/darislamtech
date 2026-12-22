// Better Auth in the browser: signs in and out, deletes the account and tells the header who is signed in. Same origin as the site, so
// no base URL is needed.
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // The header reads the session once per page load; coming back to the tab doesn't ask again.
  sessionOptions: { refetchOnWindowFocus: false },
});
