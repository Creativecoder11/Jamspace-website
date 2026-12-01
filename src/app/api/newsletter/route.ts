import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { normalizeAttribution, type AttributionRecord } from "@/lib/attributionRecord";
import {
  getAdminNotificationEmailHtml,
  getClientConfirmationAttachments,
  getNewsletterConfirmationEmailHtml,
} from "@/lib/emailTemplates";
import { pushToGoogleSheet } from "@/lib/googleSheets";
import { readLocalJson, writeLocalJson } from "@/lib/localJson";
import { getMailAddresses, sendEmails } from "@/lib/mailer";
import { getNewsletterCollection, recordNotifications } from "@/lib/mongodb";

export const runtime = "nodejs";

interface Subscriber {
  subscriberId: string;
  createdAt: string;
  email: string;
  attribution: AttributionRecord;
  status: "Subscribed";
}

const LOCAL_FILE = "newsletter.json";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Stores the subscriber once per email address. Returns false if already subscribed. */
async function saveSubscriber(subscriber: Subscriber): Promise<boolean> {
  // null = MongoDB unavailable, the local backup decides.
  let isNew: boolean | null = null;
  try {
    const collection = await getNewsletterCollection();
    if (collection) {
      const result = await collection.updateOne(
        { email: subscriber.email },
        { $setOnInsert: { ...subscriber } },
        { upsert: true },
      );
      isNew = result.upsertedCount > 0;
    }
  } catch (err) {
    console.error("[Newsletter] MongoDB save failed:", err);
  }

  const local = readLocalJson<Subscriber>(LOCAL_FILE);
  const isNewLocally = !local.some((s) => s.email === subscriber.email);
  if (isNewLocally && isNew !== false) {
    local.push(subscriber);
    writeLocalJson(LOCAL_FILE, local);
  }
  return (isNew ?? true) && isNewLocally;
}

/** Newsletter sign-up from the site footer. */
export async function POST(request: Request) {
  try {
    const body = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;

    if (body.website_fax_field) {
      return NextResponse.json({ accepted: false, error: "Bot detected" }, { status: 400 });
    }

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 150) : "";
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { accepted: false, error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const subscriber: Subscriber = {
      subscriberId: `JSN-${date}-${randomBytes(4).toString("hex").toUpperCase()}`,
      createdAt: new Date().toISOString(),
      email,
      attribution: normalizeAttribution(body.attribution),
      status: "Subscribed",
    };

    // Same answer for existing subscribers, so the form neither reveals who is
    // subscribed nor can be used to email one address repeatedly.
    if (await saveSubscriber(subscriber)) {
      const { subscriberId } = subscriber;
      const [sheetSaved, emails] = await Promise.all([
        pushToGoogleSheet(subscriber, `subscriber ${subscriberId}`),
        sendEmails(subscriberId, {
          Admin: {
            to: getMailAddresses().adminEmail,
            replyTo: email,
            subject: `[Jam Space Newsletter] New Subscriber | ${subscriberId}`,
            html: getAdminNotificationEmailHtml({
              heading: "Jam Space — New Newsletter Subscriber",
              reference: subscriberId,
              rows: [
                ["Email", email],
                ["Submitted At", subscriber.createdAt],
              ],
              attribution: subscriber.attribution,
            }),
          },
          Client: {
            to: email,
            subject: "You're Subscribed — Jam Space",
            html: getNewsletterConfirmationEmailHtml({
              subscriberId,
              submittedRows: [["Email", email]],
            }),
            attachments: getClientConfirmationAttachments(),
          },
        }),
      ]);
      await recordNotifications(getNewsletterCollection, { email }, "submitted", {
        sheet: sheetSaved ? "saved" : "failed",
        ...emails,
      });
    }

    return NextResponse.json({ accepted: true });
  } catch (error) {
    console.error("[Newsletter] Subscription failed:", error);
    return NextResponse.json(
      { accepted: false, error: "We couldn't subscribe you right now. Please try again in a moment." },
      { status: 500 },
    );
  }
}
