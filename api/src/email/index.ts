import { EMAIL_FROM, EMAIL_REPLY_TO, RESEND_API_KEY } from "@/env";
import { render, toPlainText } from "@react-email/components";
import type { ReactElement } from "react";
import { Resend } from "resend";

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

export async function sendEmail(to: string, subject: string, email: ReactElement) {
  const html = await render(email);
  if (!resend) {
    console.log(`[email] to ${to}: ${subject}\n${toPlainText(html)}`);
    return;
  }
  // Resend returns its errors instead of throwing them
  const { error } = await resend.emails.send({ from: EMAIL_FROM, replyTo: EMAIL_REPLY_TO, to, subject, html });
  if (error) console.error(`[email] not sent to ${to}: ${subject}: ${error.name}: ${error.message}`);
}
