"use client";

import { useActionState } from "react";
import { CalendarCheck2, CheckCircle2 } from "lucide-react";
import { submitBookingAction } from "@/features/booking/actions/submit-booking";
import {
  initialBookingFormState,
  type BookingFormState,
  type BookingSubmissionInput,
} from "@/entities/booking/model/schema";
import {
  contactMethodIds,
  contactMethodLabels,
  getTimeSlotLabel,
  services,
  timeSlotIds,
} from "@/shared/config/site";

function FieldError({
  state,
  name,
}: {
  state: BookingFormState;
  name: keyof BookingSubmissionInput;
}) {
  const error = state.fieldErrors?.[name]?.[0];
  return error ? (
    <p className="mt-2 text-sm font-medium text-rose-700">{error}</p>
  ) : null;
}

export function BookingForm() {
  const [state, formAction, pending] = useActionState(
    submitBookingAction,
    initialBookingFormState,
  );

  return (
    <form
      id="booking"
      key={state.bookingId ?? "booking-form"}
      action={formAction}
      className="grid gap-5"
      noValidate
    >
      <input type="hidden" name="source" value="website" />
      <div className="absolute left-[-100vw]" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.status !== "idle" ? (
        <div
          className={
            state.status === "success"
              ? "rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900"
              : "rounded-lg border border-rose-200 bg-rose-50 p-4 text-rose-900"
          }
          role="status"
          aria-live="polite"
        >
          <div className="flex gap-3">
            {state.status === "success" ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none" />
            ) : null}
            <p className="text-sm font-medium leading-6">{state.message}</p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-zinc-900">
          Full name
          <input
            className="h-12 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-100"
            name="customerName"
            autoComplete="name"
            placeholder="Maria Santos"
            required
          />
          <FieldError state={state} name="customerName" />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-zinc-900">
          Service
          <select
            className="h-12 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-100"
            name="serviceId"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
          <FieldError state={state} name="serviceId" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-zinc-900">
          Preferred date
          <input
            className="h-12 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-100"
            name="preferredDate"
            type="date"
            required
          />
          <FieldError state={state} name="preferredDate" />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-zinc-900">
          Preferred time
          <select
            className="h-12 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-100"
            name="preferredTime"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Choose a time
            </option>
            {timeSlotIds.map((slot) => (
              <option key={slot} value={slot}>
                {getTimeSlotLabel(slot)}
              </option>
            ))}
          </select>
          <FieldError state={state} name="preferredTime" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-zinc-900">
          Email
          <input
            className="h-12 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-100"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="maria@example.com"
          />
          <FieldError state={state} name="email" />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-zinc-900">
          Phone
          <input
            className="h-12 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-100"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+63 917 555 0101"
          />
          <FieldError state={state} name="phone" />
        </label>
      </div>

      <fieldset className="grid gap-3">
        <legend className="text-sm font-semibold text-zinc-900">
          Preferred contact method
        </legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {contactMethodIds.map((method) => (
            <label
              key={method}
              className="flex h-12 items-center gap-3 rounded-md border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-800 transition has-[:checked]:border-teal-700 has-[:checked]:bg-teal-50"
            >
              <input
                type="radio"
                name="preferredContactMethod"
                value={method}
                className="h-4 w-4 accent-teal-700"
                required
              />
              {contactMethodLabels[method]}
            </label>
          ))}
        </div>
        <FieldError state={state} name="preferredContactMethod" />
      </fieldset>

      <label className="grid gap-2 text-sm font-semibold text-zinc-900">
        Appointment notes
        <textarea
          className="min-h-32 rounded-md border border-zinc-300 bg-white px-3 py-3 text-base font-normal text-zinc-950 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-100"
          name="notes"
          placeholder="Tell us what you need, preferred timing, or anything the front desk should know."
          required
        />
        <FieldError state={state} name="notes" />
      </label>

      <label className="flex gap-3 text-sm leading-6 text-zinc-700">
        <input
          type="checkbox"
          name="privacyConsent"
          className="mt-1 h-4 w-4 flex-none accent-teal-700"
          required
        />
        <span>
          Luma may contact me about this request. Demo submissions are saved to
          the local booking desk.
        </span>
      </label>
      <FieldError state={state} name="privacyConsent" />

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
      >
        <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
        {pending ? "Requesting..." : "Request appointment"}
      </button>
    </form>
  );
}
