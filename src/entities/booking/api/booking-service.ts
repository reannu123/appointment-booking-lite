import "server-only";
import type { Booking } from "@prisma/client";
import type { BookingSubmissionInput } from "@/entities/booking/model/schema";
import {
  bookingStatusValues,
  canTransitionBookingStatus,
  type BookingStatus,
} from "@/entities/booking/model/status";
import { prisma } from "@/shared/lib/prisma";
import { todayDateString } from "@/shared/lib/utils";

export type CreateBookingContext = {
  ipHash?: string | null;
  userAgent?: string | null;
};

export async function createBooking(
  input: BookingSubmissionInput,
  context: CreateBookingContext = {},
) {
  return prisma.booking.create({
    data: {
      customerName: input.customerName,
      email: input.email,
      phone: input.phone,
      serviceId: input.serviceId,
      preferredDate: input.preferredDate,
      preferredTime: input.preferredTime,
      preferredContactMethod: input.preferredContactMethod,
      notes: input.notes,
      source: input.source,
      ipHash: context.ipHash,
      userAgent: context.userAgent?.slice(0, 240),
    },
  });
}

export type BookingFilter = {
  status?: BookingStatus | "ALL";
};

export async function listBookings(filter: BookingFilter = {}) {
  return prisma.booking.findMany({
    where:
      filter.status && filter.status !== "ALL"
        ? {
            status: filter.status,
          }
        : undefined,
    orderBy: [
      {
        preferredDate: "asc",
      },
      {
        preferredTime: "asc",
      },
      {
        createdAt: "desc",
      },
    ],
  });
}

export async function updateBookingStatus(id: string, status: BookingStatus) {
  if (!bookingStatusValues.includes(status)) {
    throw new Error("Unsupported booking status.");
  }

  const booking = await prisma.booking.findUnique({ where: { id } });

  if (!booking) {
    throw new Error("Booking not found.");
  }

  if (!canTransitionBookingStatus(booking.status as BookingStatus, status)) {
    throw new Error("Unsupported status transition.");
  }

  return prisma.booking.update({
    where: { id },
    data: { status },
  });
}

export async function getBookingMetrics() {
  const today = todayDateString();
  const [total, requested, confirmed, todaySchedule] = await Promise.all([
    prisma.booking.count(),
    prisma.booking.count({ where: { status: "REQUESTED" } }),
    prisma.booking.count({ where: { status: "CONFIRMED" } }),
    prisma.booking.count({
      where: {
        status: "CONFIRMED",
        preferredDate: today,
      },
    }),
  ]);

  return { total, requested, confirmed, todaySchedule };
}

export type BookingRecord = Booking;
