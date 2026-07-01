import { describe, expect, it } from "vitest";
import { parseBookingSubmission } from "@/entities/booking/model/schema";

function nextOpenDate() {
  for (let offset = 1; offset < 14; offset += 1) {
    const date = new Date();
    date.setDate(date.getDate() + offset);

    if (date.getDay() !== 0 && date.getDay() !== 1) {
      return date.toISOString().slice(0, 10);
    }
  }

  throw new Error("No open date found.");
}

function nextClosedDate() {
  for (let offset = 1; offset < 14; offset += 1) {
    const date = new Date();
    date.setDate(date.getDate() + offset);

    if (date.getDay() === 0 || date.getDay() === 1) {
      return date.toISOString().slice(0, 10);
    }
  }

  throw new Error("No closed date found.");
}

const validInput = {
  customerName: "Mara Santos",
  email: "mara@example.com",
  phone: "",
  serviceId: "cut-style",
  preferredDate: nextOpenDate(),
  preferredTime: "10:00",
  preferredContactMethod: "email",
  notes: "I need a simple trim and blow dry before an event.",
  privacyConsent: "on",
  source: "test",
  company: "",
};

describe("bookingSubmissionSchema", () => {
  it("accepts a valid booking request", () => {
    const parsed = parseBookingSubmission(validInput);
    expect(parsed.success).toBe(true);
  });

  it("requires at least one contact path", () => {
    const parsed = parseBookingSubmission({
      ...validInput,
      email: "",
      phone: "",
    });

    expect(parsed.success).toBe(false);
    expect(parsed.error?.flatten().fieldErrors.email).toContain(
      "Add an email address or phone number.",
    );
  });

  it("rejects closed days", () => {
    const parsed = parseBookingSubmission({
      ...validInput,
      preferredDate: nextClosedDate(),
    });

    expect(parsed.success).toBe(false);
    expect(parsed.error?.flatten().fieldErrors.preferredDate?.[0]).toContain(
      "Tuesday through Saturday",
    );
  });

  it("rejects unsupported time slots", () => {
    const parsed = parseBookingSubmission({
      ...validInput,
      preferredTime: "22:00",
    });

    expect(parsed.success).toBe(false);
  });
});
