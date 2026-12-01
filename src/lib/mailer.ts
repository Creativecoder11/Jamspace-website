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

/** Outcome per message role, e.g. { Admin: "sent", Client: "failed: 550 ..." }. */
export type EmailResults = Record<string, string>;

/** Worth a second try: network trouble or a temporary (4xx) refusal by the server. */
function isTemporary(err: unknown): boolean {
  const code = (err as { responseCode?: number } | null)?.responseCode;
  return code === undefined || (code >= 400 && code < 500);
}

/**
 * Sends each message independently, so one bad address can't stop the other.
 * Never throws — failures are logged with `ref` and the message's role, and returned.
 */
export async function sendEmails(
  ref: string,
  messages: Record<string, Omit<SendMailOptions, "from">>,
): Promise<EmailResults> {
  const results: EmailResults = {};
  const transporter = getMailTransporter();
  if (!transporter) {
    console.error(
      `[Email] No emails sent for ${ref}: SMTP_HOST, SMTP_USER and SMTP_PASSWORD must be set in this environment.`,
    );
    for (const role of Object.keys(messages)) results[role] = "skipped: SMTP not configured";
    return results;
  }

  const { fromAddress } = getMailAddresses();
  await Promise.all(
    Object.entries(messages).map(async ([role, message]) => {
      const send = () => transporter.sendMail({ from: fromAddress, ...message });
      try {
        const info = await send().catch(async (err) => {
          if (!isTemporary(err)) throw err;
          console.warn(`[Email] ${role} email for ${ref} will be retried:`, err);
          await new Promise((resolve) => setTimeout(resolve, 1_000));
          return send();
        });
        results[role] = `sent: ${info.response}`.slice(0, 200);
        console.log(`[Email] ${role} email sent for ${ref}.`);
      } catch (err) {
        results[role] = `failed: ${err instanceof Error ? err.message : String(err)}`.slice(0, 200);
        console.error(`[Email] ${role} email failed for ${ref}:`, err);
      }
    }),
  );
  return results;
}

/**
 * Sender / admin addresses shared by every outgoing email.
 * ADMIN_NOTIFICATION_EMAIL may list several addresses separated by commas.
 */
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
