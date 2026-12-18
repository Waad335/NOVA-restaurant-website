/**
 * DEMO reservation service.
 *
 * This is NOT connected to any restaurant. It validates the request, simulates
 * network latency and stores the booking in this browser's localStorage so the
 * portfolio demo behaves like a real flow. Swap it for a real implementation of
 * `ReservationService` (see `index.ts`) to take live bookings.
 */
import { STORAGE_KEYS, readJSON, writeJSON } from "@/lib/storage";
import { isSimulatedFull, isTooSoon, seatingTimes } from "./schedule";
import { hasErrors, validateReservation } from "./validation";
import {
  ReservationError,
  type Reservation,
  type ReservationInput,
  type ReservationService,
  type TimeSlot,
} from "./types";

/** Demo capacity per time slot for bookings made in this browser. */
const LOCAL_CAPACITY_PER_SLOT = 3;
const SIMULATED_LATENCY_MS = 1100;

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O/1/I/L

function randomCode(length: number) {
  const bytes = new Uint8Array(length);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

function createReference(date: string, existing: Set<string>) {
  const stamp = date.slice(5).replace("-", ""); // MMDD
  let reference = "";
  do reference = `NOVA-${stamp}-${randomCode(5)}`;
  while (existing.has(reference));
  return reference;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function load(): Reservation[] {
  const data = readJSON<Reservation[]>(STORAGE_KEYS.reservations, []);
  return Array.isArray(data) ? data : [];
}

function bookedCount(list: Reservation[], date: string, time: string) {
  return list.filter((r) => r.date === date && r.time === time).length;
}

export const demoReservationService: ReservationService = {
  mode: "demo",

  getSlots(date: string): TimeSlot[] {
    const list = load();
    const now = new Date();
    return seatingTimes(date).map((time) => ({
      time,
      available:
        !isTooSoon(date, time, now) &&
        !isSimulatedFull(date, time) &&
        bookedCount(list, date, time) < LOCAL_CAPACITY_PER_SLOT,
    }));
  },

  async create(input: ReservationInput): Promise<Reservation> {
    await sleep(SIMULATED_LATENCY_MS);

    const errors = validateReservation(input);
    if (hasErrors(errors)) {
      throw new ReservationError("validation", "Please check the highlighted fields.", errors);
    }

    const list = load();
    const slot = this.getSlots(input.date).find((s) => s.time === input.time);
    if (!slot?.available) {
      throw new ReservationError(
        "slot_unavailable",
        "Sorry, that time was just taken. Please choose another slot.",
        { time: "This slot is no longer available." },
      );
    }

    const reservation: Reservation = {
      ...input,
      fullName: input.fullName.trim(),
      email: input.email.trim(),
      phone: input.phone.trim(),
      requests: input.requests.trim(),
      reference: createReference(input.date, new Set(list.map((r) => r.reference))),
      createdAt: new Date().toISOString(),
      mode: "demo",
    };

    if (!writeJSON(STORAGE_KEYS.reservations, [reservation, ...list])) {
      throw new ReservationError(
        "storage",
        "Your browser blocked local storage, so the demo booking could not be saved. Allow site data or try another browser.",
      );
    }
    return reservation;
  },

  list() {
    return load().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  remove(reference: string) {
    writeJSON(
      STORAGE_KEYS.reservations,
      load().filter((r) => r.reference !== reference),
    );
  },
};
