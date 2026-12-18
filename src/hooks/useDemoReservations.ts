"use client";

import { useSyncExternalStore } from "react";
import { getReservationService, type Reservation } from "@/lib/reservations";

/** Live list of bookings saved by the demo service in this browser. */
const EMPTY: Reservation[] = [];
const listeners = new Set<() => void>();
let cache: Reservation[] | null = null;

export function refreshReservations() {
  cache = null;
  listeners.forEach((l) => l());
}

export function useDemoReservations() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => (cache ??= getReservationService().list()),
    () => EMPTY,
  );
}
