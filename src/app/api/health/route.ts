import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "appointment-booking-lite",
    timestamp: new Date().toISOString(),
  });
}
