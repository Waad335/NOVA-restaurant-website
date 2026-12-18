import { demoReservationService } from "./demo-service";
import { ReservationError, type ReservationService } from "./types";

export * from "./types";
export * from "./schedule";
export * from "./validation";

/**
 * Placeholder for a real integration (e.g. a Next.js Route Handler that writes
 * to a database or calls a booking provider). It is intentionally not
 * implemented: this portfolio project never pretends to send bookings anywhere.
 */
const productionReservationService: ReservationService = {
  mode: "production",
  getSlots: () => [],
  create: async () => {
    throw new ReservationError(
      "not_configured",
      "Live reservations are not configured for this deployment.",
    );
  },
  list: () => [],
  remove: () => {},
};

export function getReservationService(): ReservationService {
  return process.env.NEXT_PUBLIC_RESERVATION_MODE === "production"
    ? productionReservationService
    : demoReservationService;
}
