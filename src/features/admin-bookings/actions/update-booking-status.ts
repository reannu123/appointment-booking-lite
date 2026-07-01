"use server";

import { redirect } from "next/navigation";
import { getAdminSession } from "@/shared/lib/admin-session";
import {
  isBookingStatus,
  type BookingStatus,
} from "@/entities/booking/model/status";
import { updateBookingStatus } from "@/entities/booking/api/booking-service";

export async function updateBookingStatusAction(formData: FormData) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const bookingId = String(formData.get("bookingId") ?? "");
  const status = String(formData.get("status") ?? "");

  if (!bookingId || !isBookingStatus(status)) {
    redirect("/admin?error=invalid-status");
  }

  await updateBookingStatus(bookingId, status as BookingStatus);
  redirect(`/admin?updated=${bookingId}`);
}
