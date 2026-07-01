import { describe, expect, it } from "vitest";
import { canTransitionBookingStatus } from "@/entities/booking/model/status";

describe("canTransitionBookingStatus", () => {
  it("allows requested bookings to be confirmed or declined", () => {
    expect(canTransitionBookingStatus("REQUESTED", "CONFIRMED")).toBe(true);
    expect(canTransitionBookingStatus("REQUESTED", "DECLINED")).toBe(true);
  });

  it("allows confirmed bookings to be completed or canceled", () => {
    expect(canTransitionBookingStatus("CONFIRMED", "COMPLETED")).toBe(true);
    expect(canTransitionBookingStatus("CONFIRMED", "CANCELED")).toBe(true);
  });

  it("does not reopen completed bookings", () => {
    expect(canTransitionBookingStatus("COMPLETED", "REQUESTED")).toBe(false);
    expect(canTransitionBookingStatus("COMPLETED", "CANCELED")).toBe(false);
  });
});
