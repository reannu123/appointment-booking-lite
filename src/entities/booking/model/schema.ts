import { z } from "zod";
import {
  contactMethodIds,
  serviceIds,
  timeSlotIds,
} from "@/shared/config/site";
import { validateBookingSlot } from "@/entities/booking/model/availability";

function emptyToUndefined(value: unknown) {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

const optionalEmail = z.preprocess(
  emptyToUndefined,
  z.string().email("Enter a valid email address.").max(160).optional(),
);

const optionalPhone = z.preprocess(
  emptyToUndefined,
  z
    .string()
    .regex(/^[+\d][+\d\s().-]{6,23}$/, "Enter a valid phone number.")
    .max(32)
    .optional(),
);

export const bookingSubmissionSchema = z
  .object({
    customerName: z
      .string()
      .trim()
      .min(2, "Enter your name.")
      .max(90, "Keep the name under 90 characters."),
    email: optionalEmail,
    phone: optionalPhone,
    serviceId: z.enum(serviceIds, "Choose a service."),
    preferredDate: z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date."),
    preferredTime: z.enum(timeSlotIds, "Choose a time slot."),
    preferredContactMethod: z.enum(
      contactMethodIds,
      "Choose a preferred contact method.",
    ),
    notes: z
      .string()
      .trim()
      .min(8, "Add a short note for the salon.")
      .max(900, "Keep the note under 900 characters."),
    privacyConsent: z.preprocess(
      (value) => (value === true ? "on" : value),
      z.literal("on", "Confirm that Luma can contact you."),
    ),
    source: z.string().trim().max(80).optional().default("website"),
    company: z.string().trim().max(120).optional(),
  })
  .superRefine((value, ctx) => {
    if (!value.email && !value.phone) {
      ctx.addIssue({
        code: "custom",
        message: "Add an email address or phone number.",
        path: ["email"],
      });
      ctx.addIssue({
        code: "custom",
        message: "Add an email address or phone number.",
        path: ["phone"],
      });
    }

    const slot = validateBookingSlot(value.preferredDate, value.preferredTime);

    if (!slot.ok) {
      ctx.addIssue({
        code: "custom",
        message: slot.reason ?? "Choose another slot.",
        path: ["preferredDate"],
      });
    }
  });

export type BookingSubmissionInput = z.infer<typeof bookingSubmissionSchema>;

export type BookingFormState = {
  status: "idle" | "success" | "error";
  message: string;
  bookingId?: string;
  fieldErrors?: Partial<Record<keyof BookingSubmissionInput, string[]>>;
};

export const initialBookingFormState: BookingFormState = {
  status: "idle",
  message: "",
};

export function readBookingFormData(formData: FormData) {
  return {
    customerName: formData.get("customerName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    serviceId: formData.get("serviceId"),
    preferredDate: formData.get("preferredDate"),
    preferredTime: formData.get("preferredTime"),
    preferredContactMethod: formData.get("preferredContactMethod"),
    notes: formData.get("notes"),
    privacyConsent: formData.get("privacyConsent"),
    source: formData.get("source") ?? "website",
    company: formData.get("company") ?? "",
  };
}

export function parseBookingSubmission(input: unknown) {
  return bookingSubmissionSchema.safeParse(input);
}
