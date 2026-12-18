import { parseDateInput, toDateInputValue } from "@/lib/utils";
import {
  BOOKING_WINDOW_DAYS,
  MAX_GUESTS,
  isClosedOn,
  isTooSoon,
  seatingTimes,
} from "./schedule";
import type { ReservationErrors, ReservationInput } from "./types";

const NAME_RE = /^[\p{L}][\p{L}\s'.-]{1,59}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{8,20}$/;
export const REQUESTS_MAX = 400;

export function validateReservation(input: ReservationInput, now = new Date()): ReservationErrors {
  const errors: ReservationErrors = {};

  const name = input.fullName.trim();
  if (!name) errors.fullName = "Please enter your full name.";
  else if (!NAME_RE.test(name)) errors.fullName = "Use letters only (2–60 characters).";

  const email = input.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email)) errors.email = "That email address doesn't look right.";

  const phone = input.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "Please enter a phone number.";
  else if (!PHONE_RE.test(phone) || digits.length < 8 || digits.length > 15)
    errors.phone = "Enter a valid phone number (8–15 digits).";

  if (!Number.isInteger(input.guests) || input.guests < 1) errors.guests = "Choose the number of guests.";
  else if (input.guests > MAX_GUESTS) errors.guests = `Online booking is for up to ${MAX_GUESTS} guests.`;

  const date = parseDateInput(input.date);
  const today = parseDateInput(toDateInputValue(now))!;
  if (!input.date || !date) {
    errors.date = "Please pick a date.";
  } else if (date < today) {
    errors.date = "That date has already passed.";
  } else if ((date.getTime() - today.getTime()) / 86_400_000 > BOOKING_WINDOW_DAYS) {
    errors.date = `Bookings open ${BOOKING_WINDOW_DAYS} days in advance.`;
  } else if (isClosedOn(input.date)) {
    errors.date = "NOVA is closed on Mondays. Please choose another day.";
  }

  if (!errors.date) {
    if (!input.time) errors.time = "Please choose a time slot.";
    else if (!seatingTimes(input.date).includes(input.time)) errors.time = "Please choose one of the listed times.";
    else if (isTooSoon(input.date, input.time, now)) errors.time = "That time is too soon. Please pick a later slot.";
  }

  if (input.requests.length > REQUESTS_MAX)
    errors.requests = `Please keep requests under ${REQUESTS_MAX} characters.`;

  return errors;
}

export function hasErrors(errors: ReservationErrors) {
  return Object.keys(errors).length > 0;
}
