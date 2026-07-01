"use server";

import {
  initialBookingFormState,
  readBookingFormData,
  type BookingFormState,
} from "@/entities/booking/model/schema";
import { createBooking } from "@/entities/booking/api/booking-service";

export async function submitBookingAction(
  _previousState: BookingFormState,
  formData: FormData,
): Promise<BookingFormState> {
  const rawInput = readBookingFormData(formData);

  if (typeof rawInput.company === "string" && rawInput.company.trim()) {
    return {
      ...initialBookingFormState,
      status: "success",
      message: "Appointment request received.",
    };
  }

  const parsed = await import("@/entities/booking/model/schema").then(
    ({ parseBookingSubmission }) => parseBookingSubmission(rawInput),
  );

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const booking = await createBooking(parsed.data);

  return {
    status: "success",
    message:
      "Appointment request received. Luma will confirm the slot by email or phone.",
    bookingId: booking.id,
  };
}
