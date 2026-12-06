import { after } from "next/server";
import {
  findSlotConflicts,
  getBooking,
  markBookingPaid,
  markBookingUnpaid,
  type Booking,
} from "@/lib/bookings";
import {
  formatDhakaDateTime,
  formatSessionDate,
  formatSessionSummary,
  formatSessionTime,
  SESSION_TIMEZONE,
} from "@/lib/bookingSchedule";
import { generateInvoicePdf, type InvoiceData } from "@/lib/invoice";
import {
  getAdminNotificationEmailHtml,
  getBookingConfirmationEmailHtml,
  getBookingRequestEmailHtml,
  getClientConfirmationAttachments,
  type EmailRows,
} from "@/lib/emailTemplates";
import { syncBookingToSheet } from "@/lib/googleSheets";
import { escapeHtml, getMailAddresses, sendEmails, type EmailResults } from "@/lib/mailer";
import { getBookingsCollection, recordNotifications } from "@/lib/mongodb";
import type { SslcommerzTransaction } from "@/lib/sslcommerz";
import { designSession } from "@/lib/data/packages";

/** Merges our stored booking with the validated SSLCommerz transaction. */
export function bookingFromTransaction(
  tx: SslcommerzTransaction,
  stored: Booking | null,
): Booking {
  return {
    bookingId: tx.tran_id,
    createdAt: stored?.createdAt ?? new Date().toISOString(),
    name: stored?.name ?? tx.value_a ?? "",
    email: stored?.email ?? tx.value_b ?? "",
    phone: stored?.phone ?? tx.value_c ?? "",
    location: stored?.location ?? tx.value_d ?? "",
    notes: stored?.notes ?? "",
    sessionDate: stored?.sessionDate ?? "",
    sessionDay: stored?.sessionDay ?? "",
    sessionTime: stored?.sessionTime ?? "",
    sessionTimezone: stored?.sessionTimezone || SESSION_TIMEZONE,
    amount: designSession.price,
    currency: "BDT",
    status: "Paid",
    paymentStatus: "Payment Done",
    paidAt: stored?.paidAt ?? new Date().toISOString(),
    payment: {
      valId: tx.val_id,
      bankTranId: tx.bank_tran_id ?? "",
      cardType: tx.card_type ?? "",
      tranDate: tx.tran_date ?? "",
      amount: parseFloat(tx.currency_amount || tx.amount),
      currency: tx.currency_type || tx.currency,
    },
    attribution: stored?.attribution,
  };
}

export function invoiceDataFromBooking(booking: Booking): InvoiceData {
  return {
    bookingId: booking.bookingId,
    paidAt: booking.paidAt ?? booking.createdAt,
    name: booking.name,
    email: booking.email,
    phone: booking.phone,
    location: booking.location,
    amount: booking.amount,
    sessionDate: booking.sessionDate,
    sessionTime: booking.sessionTime,
    sessionTimezone: booking.sessionTimezone,
    cardType: booking.payment?.cardType,
    bankTranId: booking.payment?.bankTranId,
  };
}

/** "Sunday, 06 Dec 2026" — or a note for bookings made before date selection existed. */
function sessionDateValue(booking: Booking): string {
  return formatSessionDate(booking.sessionDate) || "Not selected";
}

/** "10:00 AM – 11:00 AM (Asia/Dhaka)" */
function sessionTimeValue(booking: Booking): string {
  return formatSessionTime(booking.sessionTime, booking.sessionTimezone) || "Not selected";
}

/** The fields the client filled in on the Book a Session form, incl. the chosen slot. */
function submittedRows(booking: Booking): EmailRows {
  return [
    ["Booking Ref", booking.bookingId],
    ["Session Date", sessionDateValue(booking)],
    ["Session Time", sessionTimeValue(booking)],
    ["Name", booking.name],
    ["Phone", booking.phone],
    ["Email", booking.email],
    ["Project Location", booking.location],
    ["About the Project", booking.notes],
  ];
}

// Every new booking attempt emails the address typed into a public form, so cap
// how often one address can be emailed (the booking itself is never blocked).
const REQUEST_EMAIL_LIMIT = 3;
const REQUEST_EMAIL_WINDOW_MS = 10 * 60_000;
const recentRequestEmails = new Map<string, number[]>();

function canEmailRequester(email: string): boolean {
  const cutoff = Date.now() - REQUEST_EMAIL_WINDOW_MS;
  for (const [key, times] of recentRequestEmails) {
    const recent = times.filter((t) => t > cutoff);
    if (recent.length) recentRequestEmails.set(key, recent);
    else recentRequestEmails.delete(key);
  }
  const key = email.toLowerCase();
  const times = recentRequestEmails.get(key) ?? [];
  if (times.length >= REQUEST_EMAIL_LIMIT) return false;
  recentRequestEmails.set(key, [...times, Date.now()]);
  return true;
}

/**
 * Announces a new, not yet paid booking: Google Sheets row plus admin and
 * client emails. Never rejects, so it can't block the payment redirect.
 */
export async function notifyBookingInitiated(booking: Booking): Promise<void> {
  const sendEmailsForRequest = async () => {
    const emailClient = canEmailRequester(booking.email);
    if (!emailClient) {
      console.warn(`[Booking] Too many requests from one address — client email skipped for ${booking.bookingId}`);
    }
    return sendEmails(booking.bookingId, {
      Admin: {
        to: getMailAddresses().adminEmail,
        replyTo: booking.email,
        subject: `[Jam Space Booking] New Session Booking Initiated — Payment Pending / Not Done Yet | ${booking.name} | ${booking.bookingId}`,
        html: getAdminNotificationEmailHtml({
          heading: "New Session Booking Initiated — Payment Pending / Not Done Yet",
          reference: booking.bookingId,
          rows: [
            ...submittedRows(booking),
            ["Amount", `${booking.currency} ${booking.amount}`],
            ["Payment Status", booking.paymentStatus],
            ["Submitted At", formatDhakaDateTime(booking.createdAt)],
          ],
          attribution: booking.attribution,
        }),
      },
      ...(emailClient && {
        Client: {
          to: booking.email,
          subject: `We've Received Your Session Booking Request — Jam Space (${booking.bookingId})`,
          html: getBookingRequestEmailHtml({
            name: escapeHtml(booking.name),
            bookingId: booking.bookingId,
            amountLabel: designSession.priceLabel,
            duration: designSession.duration,
            sessionLabel: formatSessionSummary(booking.sessionDate, booking.sessionTime),
            submittedRows: [
              ...submittedRows(booking),
              ["Session Fee", designSession.priceLabel],
              ["Payment Status", booking.paymentStatus],
            ],
          }),
          attachments: getClientConfirmationAttachments(),
        },
      }),
    });
  };

  const [sheet, emails] = await Promise.allSettled([
    syncBookingToSheet(booking, "create_booking"),
    sendEmailsForRequest(),
  ]);
  for (const result of [sheet, emails]) {
    if (result.status === "rejected") {
      console.error(`[Booking] Notification failed for ${booking.bookingId}:`, result.reason);
    }
  }
  await recordNotifications(getBookingsCollection, { bookingId: booking.bookingId }, "initiated", {
    sheet: sheet.status === "fulfilled" && sheet.value ? "saved" : "failed",
    ...(emails.status === "fulfilled" ? emails.value : { emails: `failed: ${emails.reason}` }),
  });
}

/** Records a failed/cancelled attempt (sheet after the response), without ever downgrading a paid booking. */
export async function recordUnpaidBooking(
  bookingId: string,
  status: "Failed" | "Cancelled",
): Promise<void> {
  const booking = await markBookingUnpaid(bookingId, status);
  if (booking) after(() => syncBookingToSheet(booking, "update_payment"));
}

/**
 * Records a validated payment, then — after the response, so the customer is
 * redirected right away — updates the sheet and, the first time only, emails
 * the client (with the invoice PDF) and the studio.
 */
export async function confirmPaidBooking(tx: SslcommerzTransaction): Promise<void> {
  const stored = await getBooking(tx.tran_id);
  const booking = bookingFromTransaction(tx, stored);
  const firstConfirmation = await markBookingPaid(booking);

  // Repeated on the second callback too: it updates the same row, and
  // retries the sheet if the first callback couldn't reach it.
  after(() => syncBookingToSheet(booking, "update_payment"));
  if (firstConfirmation) {
    after(async () => {
      const emails = await sendPaidEmails(booking);
      await recordNotifications(getBookingsCollection, { bookingId: booking.bookingId }, "paid", emails);
    });
  }
}

async function sendPaidEmails(booking: Booking): Promise<EmailResults> {
  let invoiceAttachments: Array<{ filename: string; content: Buffer; contentType: string }> = [];
  try {
    invoiceAttachments = [
      {
        filename: `JamSpace-Invoice-${booking.bookingId}.pdf`,
        content: Buffer.from(await generateInvoicePdf(invoiceDataFromBooking(booking))),
        contentType: "application/pdf",
      },
    ];
  } catch (err) {
    console.error(`[Booking] Invoice PDF failed for ${booking.bookingId} — sending without it:`, err);
  }

  // Safety net for the rare race where two people paid for the same slot.
  let conflicts: Awaited<ReturnType<typeof findSlotConflicts>> = [];
  try {
    conflicts = (await findSlotConflicts(booking)).filter((c) => c.status === "Paid");
  } catch (err) {
    console.error(`[Booking] Slot conflict check failed for ${booking.bookingId}:`, err);
  }
  if (conflicts.length) {
    console.warn(
      `[Booking] ${booking.bookingId} shares its slot with paid booking(s): ${conflicts.map((c) => c.bookingId).join(", ")}`,
    );
  }
  const sessionSummary = formatSessionSummary(booking.sessionDate, booking.sessionTime);
  const footerHtml = [
    conflicts.length
      ? `<p style="margin-top: 20px; padding: 12px; font-size: 13px; color: #8a1040; background: #fdecf3; border: 1px solid #f29bbd; border-radius: 6px;"><strong>Slot conflict:</strong> this time slot is also paid for by ${escapeHtml(conflicts.map((c) => c.bookingId).join(", "))}. Please contact the client to arrange another time.</p>`
      : "",
    sessionSummary
      ? `<p style="margin-top: 20px; font-size: 13px; color: #555;">The client booked <strong>${escapeHtml(sessionSummary)}</strong>. Please add the 60-minute session to the studio calendar and confirm with the client.</p>`
      : `<p style="margin-top: 20px; font-size: 13px; color: #555;">No session date was selected — please contact the client to schedule the 60-minute session.</p>`,
  ].join("");

  const payment = booking.payment;
  return sendEmails(booking.bookingId, {
    Admin: {
      to: getMailAddresses().adminEmail,
      replyTo: booking.email || undefined,
      subject: `[Jam Space Booking] Design Session Paid | ${booking.name}${booking.sessionDate ? ` | ${formatSessionDate(booking.sessionDate, true)} ${booking.sessionTime}` : ""} | ${booking.bookingId}`,
      html: getAdminNotificationEmailHtml({
        heading: "Jam Space — Design Session Booked & Paid",
        reference: booking.bookingId,
        rows: [
          ...submittedRows(booking),
          ["Payment Status", booking.paymentStatus],
          ["Amount Paid", designSession.priceLabel],
          ["Payment Method", payment?.cardType ?? ""],
          ["Bank Transaction ID", payment?.bankTranId ?? ""],
          ["Validation ID", payment?.valId ?? ""],
          ["Transaction Date", payment?.tranDate ?? ""],
          ["Paid At", formatDhakaDateTime(booking.paidAt)],
        ],
        attribution: booking.attribution,
        footerHtml,
      }),
      attachments: invoiceAttachments,
    },
    ...(booking.email && {
      Client: {
        to: booking.email,
        subject: `Your Design Session Is Confirmed — Jam Space (${booking.bookingId})`,
        html: getBookingConfirmationEmailHtml({
          name: escapeHtml(booking.name),
          bookingId: booking.bookingId,
          amountLabel: designSession.priceLabel,
          duration: designSession.duration,
          sessionLabel: sessionSummary,
          submittedRows: [
            ...submittedRows(booking),
            ["Amount Paid", designSession.priceLabel],
            ["Payment Method", payment?.cardType ?? ""],
            ["Bank Transaction ID", payment?.bankTranId ?? ""],
          ],
        }),
        // Brand logo + gallery images referenced by cid: in the template.
        attachments: [...getClientConfirmationAttachments(), ...invoiceAttachments],
      },
    }),
  });
}
