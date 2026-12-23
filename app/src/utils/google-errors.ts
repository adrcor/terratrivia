// What went wrong with Google, from the ?error=… better-auth sends back.
const MESSAGES: Record<string, string> = {
  account_not_linked:
    "an account already uses this email: log in with your password, then link Google from your settings",
  account_already_linked_to_different_user:
    "this Google account is already linked to another account",
  access_denied: "Google sign-in cancelled",
};

/** A message for ?error=…, or null without one. */
export function googleError(code: unknown): string | null {
  if (typeof code !== "string" || !code) return null;
  return (
    MESSAGES[code.toLowerCase().replaceAll(" ", "_")] ??
    "Google sign-in didn't work: try again"
  );
}
