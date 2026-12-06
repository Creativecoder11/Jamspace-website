"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock } from "lucide-react";

import {
  addDays,
  BOOKABLE_DAYS_LABEL,
  dhakaNow,
  formatSessionDate,
  isBookableDate,
  isSlotTooSoon,
  lastBookableDate,
  MONTH_NAMES,
  SESSION_HOURS_LABEL,
  SESSION_SLOTS,
  SESSION_TIMEZONE_LABEL,
  slotKey,
  toIsoDate,
  WEEKDAY_NAMES,
} from "@/lib/bookingSchedule";

export interface SessionSelection {
  /** "YYYY-MM-DD" (Asia/Dhaka), or "" */
  date: string;
  /** Slot label, e.g. "10:00 AM – 11:00 AM", or "" */
  time: string;
}

export type AvailabilityStatus = "loading" | "ready" | "error";

type SlotState = "open" | "booked" | "past";

/** Open / booked / too-soon state of every slot on a date. */
export function slotStates(date: string, booked: ReadonlySet<string>, now: Date) {
  return SESSION_SLOTS.map((slot) => ({
    slot,
    state: (isSlotTooSoon(date, slot, now)
      ? "past"
      : booked.has(slotKey(date, slot.label))
        ? "booked"
        : "open") as SlotState,
  }));
}

/** First bookable date (from today) with at least one open slot, or "". */
export function firstOpenDate(booked: ReadonlySet<string>, now: Date): string {
  const last = lastBookableDate(now);
  for (let date = dhakaNow(now).date; date <= last; date = addDays(date, 1)) {
    if (isBookableDate(date, now) && slotStates(date, booked, now).some((s) => s.state === "open")) {
      return date;
    }
  }
  return "";
}

const monthIndex = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return y * 12 + (m - 1);
};

// Same underline look as the other fields in the booking form.
const triggerClass =
  "mt-2 flex w-full items-center justify-between gap-3 border-b bg-transparent pb-2 text-left text-sm transition-colors focus:outline-none focus-visible:border-accent md:text-base";
const popoverClass =
  "absolute left-0 top-full z-30 mt-2 border border-border bg-background shadow-[0_12px_32px_rgba(25,25,25,0.12)]";

/** Closes a popover on a click outside `ref`. */
function useOutsideClick(ref: RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [ref, open, onClose]);
}

/** Escape closes just the popover — not the booking modal behind it. */
function closeOnEscape(e: ReactKeyboardEvent, onClose: () => void, trigger: HTMLButtonElement | null) {
  if (e.key !== "Escape") return false;
  e.stopPropagation();
  e.nativeEvent.stopImmediatePropagation();
  onClose();
  trigger?.focus();
  return true;
}

/**
 * Session date + time for the Book a Session form, as two compact dropdown
 * fields: a calendar popover (Sunday to Thursday only) and a list of 1-hour
 * slots. Arrow keys move inside each popover; Escape closes it.
 */
export function SessionPicker({
  idPrefix,
  value,
  onChange,
  booked,
  status,
  now,
  invalidField,
  errorId,
  dateTriggerRef,
  timeTriggerRef,
}: {
  idPrefix: string;
  value: SessionSelection;
  onChange: (next: SessionSelection) => void;
  booked: ReadonlySet<string>;
  status: AvailabilityStatus;
  now: Date;
  invalidField?: "date" | "time" | null;
  errorId?: string;
  dateTriggerRef: RefObject<HTMLButtonElement | null>;
  timeTriggerRef: RefObject<HTMLButtonElement | null>;
}) {
  const [openPanel, setOpenPanel] = useState<"date" | "time" | null>(null);
  const [closePanel] = useState(() => () => setOpenPanel(null));

  const hintId = `${idPrefix}-schedule-hint`;
  const describedBy = (field: "date" | "time") =>
    [hintId, invalidField === field && errorId].filter(Boolean).join(" ");

  const pickDate = (date: string) => {
    const keep =
      value.time &&
      slotStates(date, booked, now).some((s) => s.slot.label === value.time && s.state === "open");
    onChange({ date, time: keep ? value.time : "" });
    closePanel();
    // Straight on to the time field.
    window.setTimeout(() => timeTriggerRef.current?.focus(), 0);
  };

  const pickTime = (time: string) => {
    onChange({ date: value.date, time });
    closePanel();
    window.setTimeout(() => timeTriggerRef.current?.focus(), 0);
  };

  return (
    <div className="mt-8 md:mt-10">
      <p className="text-sm font-medium text-foreground">Choose Your Session</p>
      <p id={hintId} className="mt-1 text-xs text-muted">
        {BOOKABLE_DAYS_LABEL}, {SESSION_HOURS_LABEL} · {SESSION_TIMEZONE_LABEL} (UTC+6)
      </p>

      <div className="mt-5 grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">
        <DateField
          labelId={`${idPrefix}-date-label`}
          describedBy={describedBy("date")}
          invalid={invalidField === "date"}
          triggerRef={dateTriggerRef}
          value={value.date}
          open={openPanel === "date"}
          onToggle={() => setOpenPanel((p) => (p === "date" ? null : "date"))}
          onClose={closePanel}
          onPick={pickDate}
          booked={booked}
          status={status}
          now={now}
        />
        <TimeField
          labelId={`${idPrefix}-time-label`}
          describedBy={describedBy("time")}
          invalid={invalidField === "time"}
          triggerRef={timeTriggerRef}
          date={value.date}
          value={value.time}
          open={openPanel === "time"}
          onToggle={() => setOpenPanel((p) => (p === "time" ? null : "time"))}
          onClose={closePanel}
          onPick={pickTime}
          booked={booked}
          status={status}
          now={now}
        />
      </div>

      {status === "error" && (
        <p className="mt-3 text-xs text-muted" role="status">
          We couldn&apos;t check live availability. Pick a time and we&apos;ll confirm it before
          payment.
        </p>
      )}
    </div>
  );
}

interface FieldProps {
  labelId: string;
  describedBy: string;
  invalid: boolean;
  triggerRef: RefObject<HTMLButtonElement | null>;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  booked: ReadonlySet<string>;
  status: AvailabilityStatus;
  now: Date;
}

function triggerBorder(invalid: boolean, open: boolean) {
  return invalid || open ? "border-accent" : "border-border hover:border-foreground/40";
}

/* ---------------------------------- Date ---------------------------------- */

function DateField({
  labelId,
  describedBy,
  invalid,
  triggerRef,
  value,
  open,
  onToggle,
  onClose,
  onPick,
  booked,
  status,
  now,
}: FieldProps & { value: string; onPick: (date: string) => void }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  useOutsideClick(wrapperRef, open, onClose);

  const today = dhakaNow(now).date;
  const lastDate = lastBookableDate(now);
  const minMonth = monthIndex(today);
  const maxMonth = monthIndex(lastDate);

  const [viewMonth, setViewMonth] = useState(() => monthIndex(value || today));
  const [focusDate, setFocusDate] = useState("");
  // Each time the calendar opens, show the selected date's month.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setViewMonth(monthIndex(value || today));
      setFocusDate(value);
    }
  }

  const month = Math.min(Math.max(viewMonth, minMonth), maxMonth);
  const year = Math.floor(month / 12);
  const monthOfYear = month % 12;
  const daysInMonth = new Date(Date.UTC(year, monthOfYear + 1, 0)).getUTCDate();
  const leadingBlanks = new Date(Date.UTC(year, monthOfYear, 1)).getUTCDay();

  const isPickable = (date: string) =>
    isBookableDate(date, now) &&
    (status === "loading" || slotStates(date, booked, now).some((s) => s.state === "open"));

  const days = Array.from({ length: daysInMonth }, (_, i) => {
    const date = toIsoDate(year, monthOfYear, i + 1);
    const bookable = isBookableDate(date, now);
    return { date, day: i + 1, bookable, pickable: bookable && isPickable(date) };
  });
  // One date in the grid is reachable with Tab; arrows move from there.
  const tabStop =
    days.find((d) => d.pickable && d.date === focusDate)?.date ??
    days.find((d) => d.pickable && d.date === value)?.date ??
    days.find((d) => d.pickable)?.date ??
    "";

  useEffect(() => {
    if (!open) return;
    panelRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const button = tabStop
      ? gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${tabStop}"]`)
      : null;
    (button ?? panelRef.current?.querySelector<HTMLButtonElement>("button:not([disabled])"))?.focus({
      preventScroll: true,
    });
  }, [open, tabStop]);

  const moveFocus = (from: string, step: number) => {
    // Skip closed and fully booked days, within the booking window.
    for (let date = addDays(from, step); date >= today && date <= lastDate; date = addDays(date, Math.sign(step))) {
      if (isPickable(date)) {
        setViewMonth(monthIndex(date));
        setFocusDate(date);
        return;
      }
    }
  };

  const onGridKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const from = (e.target as HTMLElement).dataset.date;
    const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (!from || !(e.key in steps)) return;
    e.preventDefault();
    moveFocus(from, steps[e.key]);
  };

  const display = formatSessionDate(value);
  const navButton =
    "flex h-8 w-8 items-center justify-center text-accent transition-colors hover:bg-accent/10 disabled:cursor-not-allowed disabled:text-muted/30 disabled:hover:bg-transparent";

  return (
    <div ref={wrapperRef} className="relative">
      <p id={labelId} className="block text-sm font-medium text-foreground">
        Date <span className="text-accent">*</span>
      </p>
      <button
        ref={triggerRef}
        type="button"
        onClick={onToggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        className={`${triggerClass} ${triggerBorder(invalid, open)}`}
      >
        <span className={display ? "text-foreground" : "text-muted/60"}>
          {display || "Select a date"}
        </span>
        <CalendarDays className="h-4.5 w-4.5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Choose a session date"
          onKeyDown={(e) => closeOnEscape(e, onClose, triggerRef.current)}
          className={`${popoverClass} w-[19.5rem] max-w-[calc(100vw-2rem)] p-3`}
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setViewMonth(month - 1)}
              disabled={month <= minMonth}
              aria-label="Previous month"
              className={navButton}
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>
            <p aria-live="polite" className="text-sm font-medium">
              {MONTH_NAMES[monthOfYear]} {year}
            </p>
            <button
              type="button"
              onClick={() => setViewMonth(month + 1)}
              disabled={month >= maxMonth}
              aria-label="Next month"
              className={navButton}
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <div
            className="mt-2 grid grid-cols-7 border-t border-border pt-2 text-center text-[11px] text-muted"
            aria-hidden="true"
          >
            {WEEKDAY_NAMES.map((name) => (
              <span key={name} className="py-1">
                {name.slice(0, 2)}
              </span>
            ))}
          </div>

          <div ref={gridRef} onKeyDown={onGridKeyDown} className="grid grid-cols-7 gap-px">
            {Array.from({ length: leadingBlanks }, (_, i) => (
              <span key={`blank-${i}`} aria-hidden="true" />
            ))}
            {days.map(({ date, day, bookable, pickable }) => {
              const selected = value === date;
              const isToday = date === today;
              const full = bookable && !pickable;
              return (
                <button
                  key={date}
                  type="button"
                  data-date={date}
                  disabled={!pickable}
                  tabIndex={date === tabStop ? 0 : -1}
                  aria-pressed={selected}
                  aria-label={`${formatSessionDate(date)}${full ? ", fully booked" : ""}${isToday ? ", today" : ""}`}
                  onClick={() => onPick(date)}
                  className={`relative flex h-9 items-center justify-center text-sm tabular-nums transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                    selected
                      ? "bg-accent font-medium text-accent-foreground"
                      : pickable
                        ? "text-foreground hover:bg-accent/10 hover:text-accent"
                        : full
                          ? "cursor-not-allowed text-muted/40 line-through"
                          : "cursor-not-allowed text-muted/30"
                  }`}
                >
                  {day}
                  {isToday && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-2 border-t border-border pt-2 text-[11px] text-muted">
            Open {BOOKABLE_DAYS_LABEL} · Friday &amp; Saturday closed
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- Time ---------------------------------- */

function TimeField({
  labelId,
  describedBy,
  invalid,
  triggerRef,
  date,
  value,
  open,
  onToggle,
  onClose,
  onPick,
  booked,
  status,
  now,
}: FieldProps & { date: string; value: string; onPick: (time: string) => void }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  useOutsideClick(wrapperRef, open, onClose);

  const slots = date ? slotStates(date, booked, now) : [];
  const loading = status === "loading";

  useEffect(() => {
    if (!open) return;
    panelRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const list = listRef.current;
    (
      list?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]:not([disabled])') ??
      list?.querySelector<HTMLButtonElement>("button:not([disabled])")
    )?.focus({ preventScroll: true });
  }, [open]);

  const onPanelKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (closeOnEscape(e, onClose, triggerRef.current)) return;
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])") ?? [],
    );
    if (!buttons.length) return;
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next = (index + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next].focus();
  };

  return (
    <div ref={wrapperRef} className="relative">
      <p id={labelId} className="block text-sm font-medium text-foreground">
        Time <span className="text-accent">*</span>
      </p>
      <button
        ref={triggerRef}
        type="button"
        onClick={onToggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        className={`${triggerClass} ${triggerBorder(invalid, open)}`}
      >
        <span className={value ? "text-foreground" : "text-muted/60"}>{value || "Select a time"}</span>
        <span className="flex shrink-0 items-center gap-1 text-accent" aria-hidden="true">
          <Clock className="h-4.5 w-4.5" strokeWidth={1.75} />
          <ChevronDown
            className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
            strokeWidth={1.75}
          />
        </span>
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Choose a session time"
          onKeyDown={onPanelKeyDown}
          className={`${popoverClass} w-full min-w-60`}
        >
          {!date ? (
            <p className="px-4 py-4 text-sm text-muted">Select a date first.</p>
          ) : (
            <>
              <p className="border-b border-border px-4 py-2 text-xs text-muted">
                {formatSessionDate(date)}
                {loading && " · Checking availability…"}
              </p>
              <div
                ref={listRef}
                className="max-h-64 overflow-y-auto py-1"
                aria-busy={loading || undefined}
              >
                {slots.map(({ slot, state }) => {
                  const selected = value === slot.label;
                  const unavailable = state !== "open";
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={loading || unavailable}
                      aria-pressed={selected}
                      onClick={() => onPick(slot.label)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                        selected
                          ? "bg-accent font-medium text-accent-foreground"
                          : unavailable
                            ? "cursor-not-allowed text-muted/40"
                            : loading
                              ? "cursor-wait text-muted/60"
                              : "text-foreground hover:bg-accent/10 hover:text-accent"
                      }`}
                    >
                      <span className={unavailable ? "line-through" : undefined}>{slot.label}</span>
                      {unavailable && (
                        <span className="text-[10px] uppercase tracking-wide">
                          {state === "booked" ? "Booked" : "Unavailable"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
