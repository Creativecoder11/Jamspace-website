import type { Booking } from "@/lib/bookings";

/**
 * Pushes records to the Google Apps Script web app (docs/google-apps-script.gs).
 * The script picks the tab from the ID in the payload: `submissionId` → leads,
 * `bookingId` → "Session Bookings", `subscriberId` → "Newsletter Subscribers".
 *
 * Env:
 *   GOOGLE_SHEET_WEBHOOK_URL          — web app URL used by every form
 *   GOOGLE_SHEET_BOOKING_WEBHOOK_URL  — optional, sends bookings to another spreadsheet
 */

const TIMEOUT_MS = 10_000;

/** Never throws — returns whether the script reported success. */
async function postToSheet(url: string, payload: unknown, label: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    // Apps Script answers 200 even when the script fails, so read the result.
    const text = await res.text();
    let result: { result?: string; error?: string } = {};
    try {
      result = JSON.parse(text);
    } catch {
      // An HTML page instead of JSON means the web app URL or its access setting is wrong.
    }
    if (!res.ok || result.result !== "success") {
      console.error(
        `[Google Sheet] ${label} was not saved (HTTP ${res.status}):`,
        result.error || text.slice(0, 200),
      );
      return false;
    }
    console.log(`[Google Sheet] ${label} synced.`);
    return true;
  } catch (err) {
    console.error(`[Google Sheet] Failed to push ${label}:`, err);
    return false;
  }
}

export async function pushToGoogleSheet(payload: object, label: string): Promise<boolean> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  return url ? postToSheet(url, payload, label) : false;
}

/**
 * Inserts or updates the booking's row in the "Session Bookings" tab. The
 * script matches on `bookingId` and never downgrades a paid row, so repeating
 * a call is safe — which is why a failed push is retried once.
 */
export async function syncBookingToSheet(
  booking: Booking,
  action: "create_booking" | "update_payment",
): Promise<boolean> {
  const url = process.env.GOOGLE_SHEET_BOOKING_WEBHOOK_URL || process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return false;
  const payload = { action, ...booking };
  const label = `booking ${booking.bookingId} (${action}, ${booking.paymentStatus})`;
  return (await postToSheet(url, payload, label)) || postToSheet(url, payload, label);
}
