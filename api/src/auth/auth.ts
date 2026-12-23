import { pool } from "@/database/database";
import { sendEmail } from "@/email";
import { ResetPassword } from "@/email/templates/reset-password";
import { API_URL, APP_URL, BETTER_AUTH_SECRET, GOOGLE } from "@/env";
import { betterAuth } from "better-auth";
import { bearer } from "better-auth/plugins";

// Google's tokens aren't kept: nothing uses them after the sign-in.
const NO_TOKENS = {
  accessToken: null,
  refreshToken: null,
  idToken: null,
  accessTokenExpiresAt: null,
  refreshTokenExpiresAt: null,
};

export const auth = betterAuth({
  database: pool,
  baseURL: API_URL,
  basePath: "/auth",
  secret: BETTER_AUTH_SECRET,
  trustedOrigins: [APP_URL],
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    sendResetPassword: async ({ user, url }) => {
      const parsed = new URL(url);
      parsed.searchParams.set("callbackURL", APP_URL + "/reset-password");
      await sendEmail(user.email, "Reset your password — TerraTrivia", ResetPassword({ url: parsed.toString() }));
    },
  },
  // Only the email is asked for: not the name nor the picture.
  ...(GOOGLE
    ? {
        socialProviders: {
          google: {
            ...GOOGLE,
            prompt: "select_account" as const,
            disableDefaultScope: true,
            scope: ["openid", "email"],
            mapProfileToUser: (profile: { email: string }) => ({
              name: profile.email,
              image: undefined,
            }),
          },
        },
      }
    : {}),
  account: {
    accountLinking: {
      enabled: true,
      // Our emails aren't verified: signing in with Google mustn't join an account just because
      // it has the same email (someone else could have registered it). Link from the settings.
      disableImplicitLinking: true,
      allowDifferentEmails: true,
    },
  },
  databaseHooks: {
    account: {
      create: {
        after: async (account) => {
          if (account.providerId !== "google") return;
          const c = await auth.$context;
          await c.internalAdapter.updateAccount(account.id, NO_TOKENS);
        },
      },
      update: {
        before: async (account) => ({ data: { ...account, ...NO_TOKENS } }),
      },
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 30, // 5 minutes
    },
  },
  plugins: [bearer()],
});

export type Session = typeof auth.$Infer.Session.session;
export type User = typeof auth.$Infer.Session.user;
