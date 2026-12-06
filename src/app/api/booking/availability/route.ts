import { NextResponse } from "next/server";
import { getTakenSlots, isValidBookingId } from "@/lib/bookings";
import {
  dhakaNow,
  isValidSessionDate,
  lastBookableDate,
  PENDING_HOLD_MINUTES,
  SESSION_TIMEZONE,
} from "@/lib/bookingSchedule";

export const runtime = "nodejs";

/**
 * Booked design-session slots, so the calendar can disable them:
 * GET /api/booking/availability[?from=YYYY-MM-DD&to=YYYY-MM-DD&exclude=JSB-…]
 *
 * Returns only dates and times — never who booked them. `exclude` is the
 * visitor's own unpaid booking (e.g. after pressing Back on the payment page),
 * so its hold doesn't hide the slot they just picked.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const today = dhakaNow().date;
  const lastDate = lastBookableDate();

  const fromParam = params.get("from");
  const toParam = params.get("to");
  const from = isValidSessionDate(fromParam) && fromParam > today ? fromParam : today;
  const to = isValidSessionDate(toParam) && toParam < lastDate ? toParam : lastDate;
  const exclude = params.get("exclude");

  const taken = from <= to ? await getTakenSlots({ from, to }) : [];
  const seen = new Set<string>();
  const booked = taken
    .filter((slot) => !(isValidBookingId(exclude) && slot.bookingId === exclude && slot.status !== "Paid"))
    .map(({ date, time }) => ({ date, time }))
    .filter(({ date, time }) => {
      const key = `${date}|${time}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  return NextResponse.json(
    { ok: true, timezone: SESSION_TIMEZONE, from, to, holdMinutes: PENDING_HOLD_MINUTES, booked },
    { headers: { "Cache-Control": "no-store" } },
  );
}
