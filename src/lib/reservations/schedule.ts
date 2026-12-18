import { parseDateInput, toDateInputValue } from "@/lib/utils";

/** How far ahead guests may book, in days. */
export const BOOKING_WINDOW_DAYS = 90;
/** Bookings for today must start at least this many minutes from now. */
export const MIN_NOTICE_MINUTES = 60;
export const MAX_GUESTS = 12;
export const SLOT_MINUTES = 30;

/**
 * Seating times per weekday (0 = Sunday). Mirrors the fictional opening hours
 * in `data/site.ts`; the last seating is roughly an hour before closing.
 */
const SEATINGS: Record<number, { first: string; last: string } | null> = {
  0: { first: "18:00", last: "22:00" },
  1: null, // Monday: closed
  2: { first: "18:00", last: "22:30" },
  3: { first: "18:00", last: "22:30" },
  4: { first: "18:00", last: "22:30" },
  5: { first: "17:30", last: "23:30" },
  6: { first: "17:30", last: "23:30" },
};

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function isClosedOn(date: string) {
  const parsed = parseDateInput(date);
  return parsed ? SEATINGS[parsed.getDay()] === null : false;
}

/** All seating times for a date (ignores availability). */
export function seatingTimes(date: string): string[] {
  const parsed = parseDateInput(date);
  if (!parsed) return [];
  const window = SEATINGS[parsed.getDay()];
  if (!window) return [];
  const times: string[] = [];
  for (let t = toMinutes(window.first); t <= toMinutes(window.last); t += SLOT_MINUTES) {
    times.push(toTime(t));
  }
  return times;
}

/** True when the time has already passed (or is too soon) for today's date. */
export function isTooSoon(date: string, time: string, now = new Date()) {
  if (date !== toDateInputValue(now)) return false;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return toMinutes(time) < nowMinutes + MIN_NOTICE_MINUTES;
}

/**
 * Deterministic "already fully booked" simulation so the demo feels real
 * without a server: roughly one slot in five is unavailable.
 */
export function isSimulatedFull(date: string, time: string) {
  let hash = 0;
  for (const char of `${date}|${time}`) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash % 5 === 0;
}

export function todayValue(now = new Date()) {
  return toDateInputValue(now);
}

export function lastBookableValue(now = new Date()) {
  const last = new Date(now);
  last.setDate(last.getDate() + BOOKING_WINDOW_DAYS);
  return toDateInputValue(last);
}
