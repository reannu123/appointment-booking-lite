import { redirect } from "next/navigation";
import {
  getBookingMetrics,
  listBookings,
} from "@/entities/booking/api/booking-service";
import { isBookingStatus, type BookingStatus } from "@/entities/booking/model/status";
import { getAdminSession } from "@/shared/lib/admin-session";
import { AdminBookingBoard } from "@/widgets/admin/admin-booking-board";

export const dynamic = "force-dynamic";

type AdminSearchParams = {
  status?: string;
  updated?: string;
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<AdminSearchParams>;
}) {
  const params = await searchParams;
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const statusFilter: BookingStatus | "ALL" = isBookingStatus(params.status ?? "")
    ? (params.status as BookingStatus)
    : "ALL";

  const [bookings, metrics] = await Promise.all([
    listBookings({ status: statusFilter }),
    getBookingMetrics(),
  ]);

  return (
    <AdminBookingBoard
      bookings={bookings}
      metrics={metrics}
      adminEmail={session.email}
      statusFilter={statusFilter}
      updatedBookingId={params.updated}
    />
  );
}
