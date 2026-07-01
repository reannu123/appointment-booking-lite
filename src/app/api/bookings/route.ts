import { NextResponse } from "next/server";
import { createBooking } from "@/entities/booking/api/booking-service";
import {
  parseBookingSubmission,
  readBookingFormData,
} from "@/entities/booking/model/schema";
import { checkRateLimit } from "@/shared/lib/rate-limit";
import { getClientIp, hashIp } from "@/shared/lib/security";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const rawInput: Record<string, unknown> = contentType.includes(
    "multipart/form-data",
  )
    ? readBookingFormData(await request.formData())
    : {
        ...((await request.json()) as Record<string, unknown>),
        source: "api",
      };

  if (typeof rawInput.company === "string" && rawInput.company.trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const ip = getClientIp(request.headers);
  const rateLimit = checkRateLimit(`api-booking:${ip}`);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "rate_limited",
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      },
      { status: 429 },
    );
  }

  const parsed = parseBookingSubmission(rawInput);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "validation_error",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const booking = await createBooking(parsed.data, {
    ipHash: hashIp(ip),
    userAgent: request.headers.get("user-agent"),
  });

  return NextResponse.json({ ok: true, bookingId: booking.id }, { status: 201 });
}
