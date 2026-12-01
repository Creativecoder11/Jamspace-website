import nodemailer, { type SendMailOptions } from "nodemailer";

/** Nodemailer SMTP transporter, or null when SMTP isn't configured in .env. */
export function getMailTransporter() {
  const host = process.env.SMTP_HOST || process.env.NEXT_SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || process.env.NEXT_SMTP_PORT || "465", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const user = process.env.SMTP_USER || process.env.NEXT_SMTP_USER;
  const pass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD || process.env.NEXT_SMTP_PASSWORD;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    // A stalled mail server must not hold up a form submission (defaults are minutes).
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

/**
 * Sends each message independently, so one bad address can't stop the other.
 * Never throws — failures are logged with `ref` and the message's role.
 */
export async function sendEmails(
  ref: string,
  messages: Record<string, Omit<SendMailOptions, "from">>,
): Promise<void> {
  const transporter = getMailTransporter();
  if (!transporter) {
    console.warn(`[Email] SMTP is not configured in .env — no emails sent for ${ref}.`);
    return;
  }

  const { fromAddress } = getMailAddresses();
  await Promise.allSettled(
    Object.entries(messages).map(async ([role, message]) => {
      try {
        await transporter.sendMail({ from: fromAddress, ...message });
        console.log(`[Email] ${role} email sent for ${ref}.`);
      } catch (err) {
        console.error(`[Email] ${role} email failed for ${ref}:`, err);
      }
    }),
  );
}

/** Sender / admin addresses shared by every outgoing email. */
export function getMailAddresses() {
  const smtpUser = process.env.SMTP_USER || process.env.NEXT_SMTP_USER || "info@jamroll.space";
  return {
    adminEmail: process.env.ADMIN_NOTIFICATION_EMAIL || smtpUser,
    fromAddress: process.env.SMTP_FROM || `"Jam Space" <${smtpUser}>`,
  };
}

/** Escapes user-supplied text before it is placed in an HTML email. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
