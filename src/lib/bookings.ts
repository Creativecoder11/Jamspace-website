import { createHash, randomBytes } from "crypto";
import { ObjectId } from "mongodb";
import { getBookingsCollection } from "@/lib/mongodb";
import { readLocalJson, writeLocalJson } from "@/lib/localJson";
import type { AttributionRecord } from "@/lib/attributionRecord";
import { PENDING_HOLD_MINUTES, slotKey } from "@/lib/bookingSchedule";

export type BookingStatus = "Pending" | "Paid" | "Failed" | "Cancelled";
export type PaymentStatus = "Payment Not Done" | "Payment Done";

export interface BookingPayment {
  valId: string;
  bankTranId: string;
  cardType: string;
  tranDate: string;
  amount: number;
  currency: string;
}

export interface Booking {
  bookingId: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  notes: string;
  /** Session date in Asia/Dhaka, "YYYY-MM-DD". Empty on bookings made before slots existed. */
  sessionDate: string;
  /** Weekday name, "Sunday" to "Thursday". */
  sessionDay: string;
  /** Slot label, e.g. "10:00 AM – 11:00 AM". */
  sessionTime: string;
  /** Always "Asia/Dhaka". */
  sessionTimezone: string;
  amount: number;
  currency: "BDT";
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paidAt?: string;
  failedAt?: string;
  cancelledAt?: string;
  payment?: BookingPayment;
  attribution?: AttributionRecord;
}

/** Non-guessable booking reference, also used as the SSLCommerz tran_id. */
export function createBookingId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = randomBytes(5).toString("hex").toUpperCase();
  return `JSB-${date}-${random}`;
}

export function isValidBookingId(value: unknown): value is string {
  return typeof value === "string" && /^JSB-\d{8}-[A-F0-9]{10}$/.test(value);
}

/** Same booking → same _id, so concurrent inserts can't create duplicate documents. */
function bookingObjectId(bookingId: string): ObjectId {
  return new ObjectId(createHash("sha256").update(bookingId).digest("hex").slice(0, 24));
}

function isDuplicateKeyError(err: unknown): boolean {
  return (err as { code?: number } | null)?.code === 11000;
}

// Local JSON backup (data/bookings.json) — mirrors the leads backup in /api/contact.
const LOCAL_FILE = "bookings.json";

function findLocalBooking(bookingId: string): Booking | null {
  return readLocalJson<Booking>(LOCAL_FILE).find((b) => b.bookingId === bookingId) ?? null;
}

export async function saveBooking(booking: Booking): Promise<void> {
  try {
    const collection = await getBookingsCollection();
    await collection?.insertOne({ _id: bookingObjectId(booking.bookingId), ...booking });
  } catch (err) {
    console.error("[Bookings] MongoDB insert failed:", err);
  }

  const local = readLocalJson<Booking>(LOCAL_FILE);
  local.push(booking);
  writeLocalJson(LOCAL_FILE, local);
}

export async function getBooking(bookingId: string): Promise<Booking | null> {
  try {
    const collection = await getBookingsCollection();
    const doc = await collection?.findOne({ bookingId }, { projection: { _id: 0 } });
    if (doc) return doc as unknown as Booking;
  } catch (err) {
    console.error("[Bookings] MongoDB lookup failed:", err);
  }
  return findLocalBooking(bookingId);
}

/**
 * Marks a booking as paid, at most once. Returns true only for the call that
 * made the transition, so the success redirect and the IPN can't both send
 * confirmation emails. Creates the record if it was never stored.
 */
export async function markBookingPaid(booking: Booking): Promise<boolean> {
  const changes = {
    status: "Paid" as const,
    paymentStatus: "Payment Done" as const,
    paidAt: booking.paidAt,
    payment: booking.payment,
  };

  // null = MongoDB unavailable, the local backup decides.
  let transitioned: boolean | null = null;
  try {
    const collection = await getBookingsCollection();
    if (collection) {
      const result = await collection.updateOne(
        { bookingId: booking.bookingId, status: { $ne: "Paid" } },
        { $set: changes },
      );
      if (result.matchedCount > 0) {
        transitioned = true;
      } else if (await collection.findOne({ bookingId: booking.bookingId })) {
        transitioned = false;
      } else {
        try {
          await collection.insertOne({
            _id: bookingObjectId(booking.bookingId),
            ...booking,
            ...changes,
          });
          transitioned = true;
        } catch (err) {
          // The other callback (redirect / IPN) inserted it first.
          if (!isDuplicateKeyError(err)) throw err;
          transitioned = false;
        }
      }
    }
  } catch (err) {
    console.error("[Bookings] MongoDB paid update failed:", err);
  }

  const local = readLocalJson<Booking>(LOCAL_FILE);
  const index = local.findIndex((b) => b.bookingId === booking.bookingId);
  const wasPaidLocally = index !== -1 && local[index].status === "Paid";
  if (!wasPaidLocally) {
    if (index === -1) local.push({ ...booking, ...changes });
    else local[index] = { ...local[index], ...changes };
    writeLocalJson(LOCAL_FILE, local);
  }

  return (transitioned ?? true) && !wasPaidLocally;
}

/**
 * Records a failed/cancelled attempt. The "not already Paid" check is part of
 * the write itself, so it can't downgrade a booking the IPN is marking paid at
 * the same moment. Returns the updated booking, or null when it was left
 * alone (already paid, or unknown).
 */
export async function markBookingUnpaid(
  bookingId: string,
  status: "Failed" | "Cancelled",
): Promise<Booking | null> {
  const now = new Date().toISOString();
  const changes = {
    status,
    paymentStatus: "Payment Not Done" as const,
    ...(status === "Failed" ? { failedAt: now } : { cancelledAt: now }),
  };

  let updated: Booking | null = null;
  try {
    const collection = await getBookingsCollection();
    if (collection) {
      updated = (await collection.findOneAndUpdate(
        { bookingId, status: { $ne: "Paid" } },
        { $set: changes },
        { returnDocument: "after", projection: { _id: 0 } },
      )) as unknown as Booking | null;
      if (!updated && (await collection.findOne({ bookingId }))) return null; // already paid
    }
  } catch (err) {
    console.error("[Bookings] MongoDB unpaid update failed:", err);
  }

  const local = readLocalJson<Booking>(LOCAL_FILE);
  const index = local.findIndex((b) => b.bookingId === bookingId);
  if (index !== -1 && local[index].status !== "Paid") {
    local[index] = { ...local[index], ...changes };
    writeLocalJson(LOCAL_FILE, local);
    updated ??= local[index];
  }
  return updated;
}

export interface TakenSlot {
  bookingId: string;
  email: string;
  date: string;
  time: string;
  status: BookingStatus;
}

/**
 * Slots that can't be booked: every paid booking, plus unpaid bookings made in
 * the last PENDING_HOLD_MINUTES (the customer may still be on the payment
 * page). Reads MongoDB and the local JSON backup; MongoDB wins on conflicts.
 */
export async function getTakenSlots(
  range: { from: string; to: string },
  now: Date = new Date(),
): Promise<TakenSlot[]> {
  const holdCutoff = new Date(now.getTime() - PENDING_HOLD_MINUTES * 60_000).toISOString();
  const blocks = (b: Partial<Booking>) =>
    !!b.sessionDate &&
    !!b.sessionTime &&
    b.sessionDate >= range.from &&
    b.sessionDate <= range.to &&
    (b.status === "Paid" || (b.status === "Pending" && (b.createdAt ?? "") >= holdCutoff));

  const byId = new Map<string, Partial<Booking>>();
  for (const b of readLocalJson<Booking>(LOCAL_FILE)) {
    if (b.bookingId) byId.set(b.bookingId, b);
  }
  try {
    const collection = await getBookingsCollection();
    const docs = await collection
      ?.find(
        // Every status, so a cancelled record here overrides a stale local copy.
        { sessionDate: { $gte: range.from, $lte: range.to } },
        { projection: { _id: 0, bookingId: 1, email: 1, sessionDate: 1, sessionTime: 1, status: 1, createdAt: 1 } },
      )
      .toArray();
    for (const doc of docs ?? []) {
      const b = doc as unknown as Partial<Booking>;
      if (b.bookingId) byId.set(b.bookingId, b);
    }
  } catch (err) {
    console.error("[Bookings] MongoDB availability lookup failed:", err);
  }

  return [...byId.values()].filter(blocks).map((b) => ({
    bookingId: b.bookingId ?? "",
    email: b.email ?? "",
    date: b.sessionDate ?? "",
    time: b.sessionTime ?? "",
    status: b.status ?? "Pending",
  }));
}

/** Other bookings holding the same date + slot (see getTakenSlots). */
export async function findSlotConflicts(
  booking: Pick<Booking, "bookingId" | "sessionDate" | "sessionTime">,
  now: Date = new Date(),
): Promise<TakenSlot[]> {
  if (!booking.sessionDate || !booking.sessionTime) return [];
  const key = slotKey(booking.sessionDate, booking.sessionTime);
  const taken = await getTakenSlots({ from: booking.sessionDate, to: booking.sessionDate }, now);
  return taken.filter((t) => t.bookingId !== booking.bookingId && slotKey(t.date, t.time) === key);
}
