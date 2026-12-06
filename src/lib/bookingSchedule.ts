/**
 * Design-session schedule rules, shared by the booking calendar (client) and
 * the booking API (server) so the two can never disagree.
 *
 * All dates are calendar dates in Asia/Dhaka ("YYYY-MM-DD") and all times are
 * Dhaka wall-clock times. Bangladesh has no daylight saving, so Dhaka is always
 * UTC+6 and the math below needs no timezone database. No Node-only imports:
 * this file is bundled into the browser too.
 */

export const SESSION_TIMEZONE = "Asia/Dhaka";
export const SESSION_TIMEZONE_LABEL = "Dhaka Time";
const DHAKA_OFFSET_MS = 6 * 60 * 60_000;
const DAY_MS = 24 * 60 * 60_000;

/** 0 = Sunday … 6 = Saturday. Sessions run Sunday to Thursday (closed Friday and Saturday). */
export const BOOKABLE_WEEKDAYS: readonly number[] = [0, 1, 2, 3, 4];
export const BOOKABLE_DAYS_LABEL = "Sunday to Thursday";

/** First session starts 10:00 AM, last one ends 7:00 PM. */
const DAY_START_MINUTES = 10 * 60;
const DAY_END_MINUTES = 19 * 60;
/** Matches designSession.duration ("60 Minutes"). */
export const SESSION_LENGTH_MINUTES = 60;
export const SESSION_HOURS_LABEL = "10:00 AM – 7:00 PM";

/** A slot starting sooner than this (on today's date) can no longer be booked. */
export const MIN_LEAD_MINUTES = 60;
/** How far ahead a session can be booked. */
export const BOOKING_WINDOW_DAYS = 90;
/**
 * An unpaid booking keeps its slot this long, so two people can't pay for the
 * same slot at once. Cancelled / failed payments release it straight away.
 */
export const PENDING_HOLD_MINUTES = 20;

export const WEEKDAY_NAMES = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
] as const;
export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export interface SessionSlot {
  /** Start time as "HH:mm" (24h, Dhaka). */
  id: string;
  startMinutes: number;
  /** Shown everywhere and stored as `sessionTime`, e.g. "10:00 AM – 11:00 AM". */
  label: string;
}

function formatClock(minutes: number): string {
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
}

export const SESSION_SLOTS: readonly SessionSlot[] = Array.from(
  { length: (DAY_END_MINUTES - DAY_START_MINUTES) / SESSION_LENGTH_MINUTES },
  (_, i) => {
    const start = DAY_START_MINUTES + i * SESSION_LENGTH_MINUTES;
    return {
      id: `${String(Math.floor(start / 60)).padStart(2, "0")}:${String(start % 60).padStart(2, "0")}`,
      startMinutes: start,
      label: `${formatClock(start)} – ${formatClock(start + SESSION_LENGTH_MINUTES)}`,
    };
  },
);

export function findSlot(time: string | undefined | null): SessionSlot | undefined {
  if (!time) return undefined;
  const normalized = time.trim().replace(/\s*[-–—]\s*/, " – ");
  return SESSION_SLOTS.find((s) => s.label === normalized || s.id === time.trim());
}

/* --------------------------------- Dates ---------------------------------- */

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** "YYYY-MM-DD" → UTC midnight of that calendar date (ms), or null when invalid. */
function dateToUtcMs(iso: string | undefined | null): number | null {
  const match = typeof iso === "string" ? ISO_DATE.exec(iso) : null;
  if (!match) return null;
  const [, y, m, d] = match.map(Number);
  const ms = Date.UTC(y, m - 1, d);
  const check = new Date(ms);
  // Rejects dates like 2026-02-31 that Date.UTC would roll over.
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) {
    return null;
  }
  return ms;
}

function utcMsToDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

export function isValidSessionDate(iso: unknown): iso is string {
  return typeof iso === "string" && dateToUtcMs(iso) !== null;
}

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  return utcMsToDate(Date.UTC(year, monthIndex, day));
}

export function addDays(iso: string, days: number): string {
  const ms = dateToUtcMs(iso);
  return ms === null ? iso : utcMsToDate(ms + days * DAY_MS);
}

/** 0 = Sunday … 6 = Saturday, or -1 when the date is invalid. */
export function weekdayOf(iso: string): number {
  const ms = dateToUtcMs(iso);
  return ms === null ? -1 : new Date(ms).getUTCDay();
}

export function weekdayName(iso: string | undefined | null): string {
  return iso ? (WEEKDAY_NAMES[weekdayOf(iso)] ?? "") : "";
}

/** Today's date and the minutes since midnight, in Dhaka. */
export function dhakaNow(now: Date = new Date()): { date: string; minutes: number } {
  const shifted = new Date(now.getTime() + DHAKA_OFFSET_MS);
  return {
    date: shifted.toISOString().slice(0, 10),
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
  };
}

/** The real instant a slot starts. */
export function slotStart(date: string, slot: SessionSlot): Date | null {
  const ms = dateToUtcMs(date);
  return ms === null ? null : new Date(ms + slot.startMinutes * 60_000 - DHAKA_OFFSET_MS);
}

export function lastBookableDate(now: Date = new Date()): string {
  return addDays(dhakaNow(now).date, BOOKING_WINDOW_DAYS);
}

/** A Sunday–Thursday date from today up to the end of the booking window. */
export function isBookableDate(iso: string, now: Date = new Date()): boolean {
  if (!isValidSessionDate(iso) || !BOOKABLE_WEEKDAYS.includes(weekdayOf(iso))) return false;
  const today = dhakaNow(now).date;
  return iso >= today && iso <= lastBookableDate(now);
}

/** True when the slot starts in the past or within MIN_LEAD_MINUTES. */
export function isSlotTooSoon(date: string, slot: SessionSlot, now: Date = new Date()): boolean {
  const start = slotStart(date, slot);
  return !start || start.getTime() - now.getTime() < MIN_LEAD_MINUTES * 60_000;
}

/** Key used to compare booked slots: "2026-12-06|10:00 AM – 11:00 AM". */
export function slotKey(date: string, time: string): string {
  return `${date}|${findSlot(time)?.label ?? time}`;
}

/* ------------------------------- Formatting ------------------------------- */

/** "Sunday, 06 Dec 2026" (or "Sun, 06 Dec 2026" when `short`). */
export function formatSessionDate(iso: string | undefined | null, short = false): string {
  const ms = dateToUtcMs(iso);
  if (ms === null) return "";
  const d = new Date(ms);
  const weekday = WEEKDAY_NAMES[d.getUTCDay()];
  return `${short ? weekday.slice(0, 3) : weekday}, ${String(d.getUTCDate()).padStart(2, "0")} ${MONTH_NAMES[d.getUTCMonth()].slice(0, 3)} ${d.getUTCFullYear()}`;
}

/** "10:00 AM – 11:00 AM (Asia/Dhaka)" */
export function formatSessionTime(time: string | undefined | null, timezone = SESSION_TIMEZONE): string {
  return time ? `${time} (${timezone || SESSION_TIMEZONE})` : "";
}

/** "Sunday, 06 Dec 2026 • 11:00 AM – 12:00 PM (Dhaka Time)", or "" when not set. */
export function formatSessionSummary(date: string | undefined | null, time: string | undefined | null): string {
  const day = formatSessionDate(date);
  if (!day || !time) return "";
  return `${day} • ${time} (${SESSION_TIMEZONE_LABEL})`;
}

/** An ISO timestamp as "Thursday, 03 Dec 2026, 4:05 PM" in Dhaka time. */
export function formatDhakaDateTime(isoTimestamp: string | undefined | null): string {
  if (!isoTimestamp) return "";
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return isoTimestamp;
  const { date: day, minutes } = dhakaNow(date);
  return `${formatSessionDate(day)}, ${formatClock(minutes)} (${SESSION_TIMEZONE_LABEL})`;
}

/* ------------------------------- Validation ------------------------------- */

export type SessionSelectionResult =
  | { ok: true; sessionDate: string; sessionDay: string; sessionTime: string; sessionTimezone: string }
  | { ok: false; field: "date" | "time"; error: string };

/**
 * Checks a requested date + slot against the schedule rules (not against
 * other bookings — the API does that). Returns the normalized values to store.
 */
export function validateSessionSelection(
  date: unknown,
  time: unknown,
  now: Date = new Date(),
): SessionSelectionResult {
  if (typeof date !== "string" || !date.trim()) {
    return { ok: false, field: "date", error: "Please choose a date for your session." };
  }
  const sessionDate = date.trim();
  if (!isValidSessionDate(sessionDate)) {
    return { ok: false, field: "date", error: "Please choose a valid session date." };
  }
  if (!BOOKABLE_WEEKDAYS.includes(weekdayOf(sessionDate))) {
    return { ok: false, field: "date", error: `Sessions are available ${BOOKABLE_DAYS_LABEL} only. Please choose another date.` };
  }
  if (sessionDate < dhakaNow(now).date) {
    return { ok: false, field: "date", error: "That date has already passed. Please choose an upcoming date." };
  }
  if (sessionDate > lastBookableDate(now)) {
    return {
      ok: false,
      field: "date",
      error: `Sessions can be booked up to ${BOOKING_WINDOW_DAYS} days in advance. Please choose an earlier date.`,
    };
  }

  if (typeof time !== "string" || !time.trim()) {
    return { ok: false, field: "time", error: "Please choose a time slot for your session." };
  }
  const slot = findSlot(time);
  if (!slot) {
    return {
      ok: false,
      field: "time",
      error: `Please choose one of the available time slots (${SESSION_HOURS_LABEL}, ${SESSION_TIMEZONE_LABEL}).`,
    };
  }
  if (isSlotTooSoon(sessionDate, slot, now)) {
    return {
      ok: false,
      field: "time",
      error: "That time slot is no longer available. Please choose a later time or another date.",
    };
  }

  return {
    ok: true,
    sessionDate,
    sessionDay: weekdayName(sessionDate),
    sessionTime: slot.label,
    sessionTimezone: SESSION_TIMEZONE,
  };
}
