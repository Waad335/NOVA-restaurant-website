"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CalendarDays,
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { DemoNote } from "@/components/ui/DemoNote";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OPENING_HOURS } from "@/data/site";
import { refreshReservations, useDemoReservations } from "@/hooks/useDemoReservations";
import {
  MAX_GUESTS,
  REQUESTS_MAX,
  ReservationError,
  getReservationService,
  isClosedOn,
  lastBookableValue,
  todayValue,
  validateReservation,
  type Reservation as ReservationRecord,
  type ReservationErrors,
  type ReservationField,
  type ReservationInput,
} from "@/lib/reservations";
import { cn, formatLongDate } from "@/lib/utils";

const service = getReservationService();
const FIELD_ORDER: ReservationField[] = ["fullName", "email", "phone", "guests", "date", "time", "requests"];
const INITIAL: ReservationInput = { fullName: "", email: "", phone: "", guests: 2, date: "", time: "", requests: "" };
const noopSubscribe = () => () => {};

type Status = "idle" | "submitting" | "success" | "error";

function Field({
  id,
  label,
  icon,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  icon: ReactNode;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-center gap-2 text-sm font-medium text-cloud">
        <span className="text-lavender" aria-hidden="true">
          {icon}
        </span>
        {label}
        <span className="text-mist" aria-hidden="true">
          *
        </span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-[#a3392b]">
          <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-mist">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const inputClass = (invalid?: boolean) =>
  cn(
    "h-12 w-full rounded-2xl border bg-space/60 px-4 text-base text-cloud placeholder:text-mist/60 transition focus:outline-none focus:ring-2",
    invalid ? "border-[#b4442f]/70 focus:ring-[#b4442f]/30" : "border-cloud/12 focus:border-cyan focus:ring-cyan/20",
  );

export function Reservation() {
  const [values, setValues] = useState<ReservationInput>(INITIAL);
  const [touched, setTouched] = useState<Partial<Record<ReservationField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serviceError, setServiceError] = useState<string | null>(null);
  const [serverErrors, setServerErrors] = useState<ReservationErrors>({});
  const [result, setResult] = useState<ReservationRecord | null>(null);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const bookings = useDemoReservations();

  // Dates come from the visitor's clock, so compute them only in the browser
  const today = useSyncExternalStore(noopSubscribe, () => todayValue(), () => "");
  const maxDate = useSyncExternalStore(noopSubscribe, () => lastBookableValue(), () => "");

  // Validation reads the clock, so it only runs once we're in the browser (today !== "")
  const errors = useMemo<ReservationErrors>(
    () => (today ? { ...validateReservation(values), ...serverErrors } : {}),
    [today, values, serverErrors],
  );
  const showError = (field: ReservationField) => (touched[field] || submitted ? errors[field] : undefined);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const slots = useMemo(() => (values.date && !isClosedOn(values.date) ? service.getSlots(values.date) : []), [values.date, bookings]);

  const update = <K extends ReservationField>(field: K, value: ReservationInput[K]) => {
    setValues((v) => {
      const next = { ...v, [field]: value };
      if (field === "date") next.time = ""; // slots differ per day
      return next;
    });
    if (serverErrors[field]) setServerErrors((e) => ({ ...e, [field]: undefined }));
    if (status === "error") setStatus("idle");
  };
  const blur = (field: ReservationField) => setTouched((t) => ({ ...t, [field]: true }));

  const ariaFor = (field: ReservationField, id: string, hint?: boolean) => ({
    id,
    "aria-invalid": !!showError(field) || undefined,
    "aria-describedby": showError(field) ? `${id}-error` : hint ? `${id}-hint` : undefined,
  });

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    setServiceError(null);
    const current = validateReservation(values);
    const firstInvalid = FIELD_ORDER.find((f) => current[f]);
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`);
      el?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const reservation = await service.create(values);
      setResult(reservation);
      setStatus("success");
      refreshReservations();
    } catch (error) {
      setStatus("error");
      if (error instanceof ReservationError) {
        setServiceError(error.message);
        if (error.fieldErrors) setServerErrors(error.fieldErrors);
        if (error.code === "slot_unavailable") refreshReservations();
      } else {
        setServiceError("Something went wrong while saving the demo booking. Please try again.");
      }
    }
  }

  function resetForm() {
    setValues(INITIAL);
    setTouched({});
    setSubmitted(false);
    setServerErrors({});
    setServiceError(null);
    setStatus("idle");
    setCopied("idle");
    setResult(null);
  }

  async function copyReference() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.reference);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <section id="reservations" aria-label="Reservations" className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-20 size-[42vmax] rounded-full bg-lavender/10 blur-[140px] motion-safe:animate-drift" />
        <div className="absolute -left-40 bottom-0 size-[30vmax] rounded-full bg-cyan/10 blur-[120px]" />
      </div>

      <div className="container-nova grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* ── Info column ── */}
        <div>
          <SectionHeading
            label="Table reservation"
            title="Reserve your orbit"
            intro="Choose a date and an available seating time. We hold tables for fifteen minutes; the full tasting journey takes about two and a half hours."
          />
          <DemoNote className="mt-8">
            Demo mode: bookings are saved only in this browser. No restaurant receives them.
          </DemoNote>

          <div className="mt-10 rounded-3xl border border-cloud/10 bg-space-2/60 p-6">
            <h3 className="flex items-center gap-2 font-sans text-sm font-semibold text-lavender">
              <Clock className="size-4" aria-hidden="true" /> Seating hours (fictional)
            </h3>
            <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {OPENING_HOURS.map((row) => (
                <div key={row.days}>
                  <dt className="text-mist">{row.days}</dt>
                  <dd className="font-medium text-cloud">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          {bookings.length > 0 && (
            <div id="my-bookings" className="mt-6 rounded-3xl border border-cloud/10 bg-space-2/60 p-6">
              <h3 className="font-sans text-sm font-semibold text-lavender">
                Your demo bookings in this browser ({bookings.length})
              </h3>
              <ul className="mt-4 space-y-3">
                {bookings.slice(0, 5).map((b) => (
                  <li key={b.reference} className="flex items-center justify-between gap-3 rounded-2xl bg-cloud/[0.03] px-4 py-3 text-sm">
                    <span className="min-w-0">
                      <span className="block font-semibold tabular-nums text-cloud">{b.reference}</span>
                      <span className="block truncate text-mist">
                        {formatLongDate(b.date)} · {b.time} · {b.guests} {b.guests === 1 ? "guest" : "guests"}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        service.remove(b.reference);
                        refreshReservations();
                      }}
                      aria-label={`Delete demo booking ${b.reference}`}
                      className="grid size-10 shrink-0 place-items-center rounded-full text-mist transition hover:bg-cloud/10 hover:text-cloud"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ── Form / confirmation ── */}
        <div className="relative self-start">
          <div aria-hidden="true" className="absolute -inset-px rounded-[34px] bg-gradient-to-br from-violet/40 via-cloud/5 to-lavender/40" />
          <div className="relative rounded-[33px] bg-space-2 p-6 sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" && result ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  role="status"
                  aria-live="polite"
                  className="py-4 text-center"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                    className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan shadow-[0_0_60px_rgba(31,74,51,.6)]"
                  >
                    <Check className="size-9 text-space" strokeWidth={3} aria-hidden="true" />
                  </motion.span>
                  <h3 className="mt-8 font-display text-3xl font-bold text-cloud sm:text-4xl">Your table is held</h3>
                  <p className="mt-3 text-mist">
                    Thank you, {result.fullName.split(" ")[0]}. Here is your demo reservation reference:
                  </p>

                  <div className="mx-auto mt-6 flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-cyan/30 bg-cyan/5 py-3 pl-5 pr-2">
                    <span className="select-all whitespace-nowrap font-display text-lg font-bold tracking-wide text-cyan sm:text-xl">
                      {result.reference}
                    </span>
                    <button
                      type="button"
                      onClick={copyReference}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm text-cloud transition hover:bg-cloud/10"
                    >
                      {copied === "done" ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                      {copied === "done" ? "Copied" : "Copy"}
                    </button>
                  </div>
                  {copied === "failed" && (
                    <p className="mt-2 text-xs text-mist">Copy isn’t allowed here. Select the reference to copy it.</p>
                  )}

                  <dl className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3 text-left text-sm">
                    {[
                      ["Date", formatLongDate(result.date)],
                      ["Time", result.time],
                      ["Guests", String(result.guests)],
                      ["Confirmation to", result.email],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-2xl border border-cloud/10 p-4">
                        <dt className="text-mist">{k}</dt>
                        <dd className="mt-1 break-words font-semibold text-cloud">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mx-auto mt-6 max-w-md text-xs leading-relaxed text-mist">
                    This is a portfolio demo. No email was sent and no restaurant received this booking; it is saved only in
                    this browser.
                  </p>
                  <div className="mt-8 flex justify-center">
                    <MagneticButton variant="outline" onClick={resetForm}>
                      Make another booking
                    </MagneticButton>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  aria-label="Table reservation form"
                  className="grid gap-6 sm:grid-cols-2"
                >
                  <AnimatePresence>
                    {serviceError && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        role="alert"
                        className="overflow-hidden sm:col-span-2"
                      >
                        <div className="flex items-start gap-3 rounded-2xl border border-[#b4442f]/40 bg-[#b4442f]/10 p-4 text-sm text-cloud">
                          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[#a3392b]" aria-hidden="true" />
                          <span>{serviceError}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {submitted && FIELD_ORDER.some((f) => errors[f]) && !serviceError && (
                    <p role="alert" className="text-sm text-[#a3392b] sm:col-span-2">
                      Please fix the highlighted fields to continue.
                    </p>
                  )}

                  <Field id="res-name" label="Full name" icon={<User className="size-4" />} error={showError("fullName")} className="sm:col-span-2">
                    <input
                      {...ariaFor("fullName", "res-name")}
                      data-field="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                      onBlur={() => blur("fullName")}
                      placeholder="Your full name"
                      className={inputClass(!!showError("fullName"))}
                    />
                  </Field>

                  <Field id="res-email" label="Email" icon={<Mail className="size-4" />} error={showError("email")}>
                    <input
                      {...ariaFor("email", "res-email")}
                      data-field="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => update("email", e.target.value)}
                      onBlur={() => blur("email")}
                      placeholder="you@example.com"
                      className={inputClass(!!showError("email"))}
                    />
                  </Field>

                  <Field id="res-phone" label="Phone" icon={<Phone className="size-4" />} error={showError("phone")}>
                    <input
                      {...ariaFor("phone", "res-phone")}
                      data-field="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      onBlur={() => blur("phone")}
                      placeholder="+20 1X XXXX XXXX"
                      className={inputClass(!!showError("phone"))}
                    />
                  </Field>

                  <Field id="res-guests" label="Guests" icon={<Users className="size-4" />} error={showError("guests")}>
                    <select
                      {...ariaFor("guests", "res-guests")}
                      data-field="guests"
                      required
                      value={values.guests}
                      onChange={(e) => update("guests", Number(e.target.value))}
                      onBlur={() => blur("guests")}
                      className={cn(inputClass(!!showError("guests")), "appearance-none")}
                    >
                      {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n} className="bg-space-2">
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    id="res-date"
                    label="Date"
                    icon={<CalendarDays className="size-4" />}
                    error={showError("date")}
                    hint="Closed on Mondays. Book up to 90 days ahead."
                  >
                    <input
                      {...ariaFor("date", "res-date", true)}
                      data-field="date"
                      type="date"
                      required
                      min={today || undefined}
                      max={maxDate || undefined}
                      value={values.date}
                      onChange={(e) => update("date", e.target.value)}
                      onBlur={() => blur("date")}
                      className={inputClass(!!showError("date"))}
                    />
                  </Field>

                  <fieldset className="sm:col-span-2" aria-describedby={showError("time") ? "res-time-error" : "res-time-hint"}>
                    <legend className="mb-2 flex items-center gap-2 text-sm font-medium text-cloud">
                      <Clock className="size-4 text-lavender" aria-hidden="true" /> Available time slot
                      <span className="text-mist" aria-hidden="true">
                        *
                      </span>
                    </legend>
                    {!values.date || errors.date ? (
                      <p id="res-time-hint" className="rounded-2xl border border-dashed border-cloud/12 p-4 text-sm text-mist">
                        {values.date && errors.date ? errors.date : "Pick a date to see available seating times."}
                      </p>
                    ) : (
                      <>
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                          {slots.map((slot, i) => {
                            const checked = values.time === slot.time;
                            return (
                              <label
                                key={slot.time}
                                className={cn(
                                  "relative flex h-12 items-center justify-center rounded-xl border text-sm font-medium tabular-nums transition",
                                  !slot.available && "cursor-not-allowed border-cloud/5 text-mist/40 line-through",
                                  slot.available && !checked && "cursor-pointer border-cloud/12 text-cloud hover:border-lavender",
                                  checked && "border-cyan bg-cyan/15 text-space shadow-[0_0_20px_rgba(46,107,74,.25)]",
                                  "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan",
                                )}
                              >
                                <input
                                  type="radio"
                                  name="time"
                                  value={slot.time}
                                  checked={checked}
                                  disabled={!slot.available}
                                  data-field={i === slots.findIndex((s) => s.available) ? "time" : undefined}
                                  onChange={() => {
                                    update("time", slot.time);
                                    blur("time");
                                  }}
                                  className="sr-only"
                                  aria-label={`${slot.time}${slot.available ? "" : " (fully booked)"}`}
                                />
                                {slot.time}
                              </label>
                            );
                          })}
                        </div>
                        {showError("time") ? (
                          <p id="res-time-error" className="mt-2 flex items-center gap-1.5 text-sm text-[#a3392b]">
                            <AlertTriangle className="size-3.5" aria-hidden="true" /> {showError("time")}
                          </p>
                        ) : (
                          <p id="res-time-hint" className="mt-2 text-xs text-mist">
                            Crossed-out times are fully booked (simulated availability).
                          </p>
                        )}
                      </>
                    )}
                  </fieldset>

                  <div className="sm:col-span-2">
                    <label htmlFor="res-requests" className="mb-2 flex items-center justify-between gap-2 text-sm font-medium text-cloud">
                      <span className="flex items-center gap-2">
                        <MessageSquare className="size-4 text-lavender" aria-hidden="true" /> Special requests
                        <span className="font-normal text-mist">(optional)</span>
                      </span>
                      <span className={cn("text-xs tabular-nums", values.requests.length > REQUESTS_MAX ? "text-[#a3392b]" : "text-mist")}>
                        {values.requests.length}/{REQUESTS_MAX}
                      </span>
                    </label>
                    <textarea
                      id="res-requests"
                      data-field="requests"
                      rows={3}
                      value={values.requests}
                      onChange={(e) => update("requests", e.target.value)}
                      onBlur={() => blur("requests")}
                      aria-invalid={!!showError("requests") || undefined}
                      aria-describedby={showError("requests") ? "res-requests-error" : undefined}
                      placeholder="Allergies, celebrations, accessibility needs…"
                      className={cn(inputClass(!!showError("requests")), "h-auto resize-y py-3")}
                    />
                    {showError("requests") && (
                      <p id="res-requests-error" className="mt-2 text-sm text-[#a3392b]">
                        {showError("requests")}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-mist">* Required fields. Your details stay in this browser.</p>
                    <MagneticButton type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Holding your table…
                        </>
                      ) : status === "error" ? (
                        "Try again"
                      ) : (
                        "Confirm reservation"
                      )}
                    </MagneticButton>
                  </div>
                  <p className="sr-only" aria-live="polite">
                    {status === "submitting" ? "Submitting your reservation" : ""}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
