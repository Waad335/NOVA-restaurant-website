export interface ReservationInput {
  fullName: string;
  email: string;
  phone: string;
  guests: number;
  /** Local date, YYYY-MM-DD */
  date: string;
  /** 24h time, HH:MM */
  time: string;
  requests: string;
}

export interface Reservation extends ReservationInput {
  reference: string;
  createdAt: string;
  /** Always "demo" in this project — nothing is sent to a restaurant. */
  mode: "demo";
}

export type ReservationField = keyof ReservationInput;
export type ReservationErrors = Partial<Record<ReservationField, string>>;

export interface TimeSlot {
  time: string;
  available: boolean;
}

export type ReservationErrorCode = "validation" | "slot_unavailable" | "storage" | "not_configured";

export class ReservationError extends Error {
  constructor(
    public code: ReservationErrorCode,
    message: string,
    public fieldErrors?: ReservationErrors,
  ) {
    super(message);
    this.name = "ReservationError";
  }
}

/**
 * Any reservation backend (demo or real) implements this interface,
 * so the UI never needs to know which one it is talking to.
 */
export interface ReservationService {
  readonly mode: "demo" | "production";
  getSlots(date: string): TimeSlot[];
  create(input: ReservationInput): Promise<Reservation>;
  list(): Reservation[];
  remove(reference: string): void;
}
