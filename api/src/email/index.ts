import { ResetPassword } from "./templates/reset-password";
import { VerifyEmail } from "./templates/verify-email";
import { EMAIL_FROM, RESEND_API_KEY } from "@/env";
import { render } from "@react-email/components";
import { Resend } from "resend";

const resend = new Resend(RESEND_API_KEY);

async function sendEmail(email: { to: string; subject: string; html: string }) {
  // resend returns errors instead of throwing them
  const { error } = await resend.emails.send({ from: EMAIL_FROM, ...email });
  if (error) {
    throw new Error(`Failed to send email: ${error.name}: ${error.message}`);
  }
}

export async function sendVerificationEmail(data: { user: { email: string }; url: string }) {
  const html = await render(VerifyEmail({ url: data.url }));

  await sendEmail({
    to: data.user.email,
    subject: "Verify your email — TerraTrivia",
    html,
  });
}

export async function sendResetPasswordEmail(data: { user: { email: string }; url: string }) {
  const html = await render(ResetPassword({ url: data.url }));

  await sendEmail({
    to: data.user.email,
    subject: "Reset your password — TerraTrivia",
    html,
  });
}
