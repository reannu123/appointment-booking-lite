import Link from "next/link";
import {
  CalendarCheck,
  ClipboardList,
  Clock3,
  LogOut,
  Save,
  Sparkles,
} from "lucide-react";
import { logoutAction } from "@/features/admin-auth/actions/login";
import { updateBookingStatusAction } from "@/features/admin-bookings/actions/update-booking-status";
import {
  bookingStatuses,
  getBookingStatusMeta,
  type BookingStatus,
} from "@/entities/booking/model/status";
import type { BookingRecord } from "@/entities/booking/api/booking-service";
import {
  contactMethodLabels,
  getServiceLabel,
  getTimeSlotLabel,
} from "@/shared/config/site";
import { cn, formatDate, formatDateTime, pluralize } from "@/shared/lib/utils";

type Metrics = {
  total: number;
  requested: number;
  confirmed: number;
  todaySchedule: number;
};

type Props = {
  bookings: BookingRecord[];
  metrics: Metrics;
  adminEmail: string;
  statusFilter: BookingStatus | "ALL";
  updatedBookingId?: string;
};

const metricCards = [
  { key: "total", label: "Total bookings", icon: ClipboardList },
  { key: "requested", label: "Requested", icon: Clock3 },
  { key: "confirmed", label: "Confirmed", icon: CalendarCheck },
  { key: "todaySchedule", label: "Today", icon: Sparkles },
] as const;

export function AdminBookingBoard({
  bookings,
  metrics,
  adminEmail,
  statusFilter,
  updatedBookingId,
}: Props) {
  return (
    <main className="min-h-screen bg-zinc-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-zinc-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/"
              className="text-sm font-semibold text-teal-800 hover:text-teal-950"
            >
              Back to site
            </Link>
            <h1 className="mt-4 text-3xl font-bold tracking-normal text-zinc-950">
              Booking desk
            </h1>
            <p className="mt-2 text-zinc-600">
              Review salon appointment requests and move each one through a
              simple front-desk workflow.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="rounded-md bg-white px-4 py-3 text-sm font-medium text-zinc-700 ring-1 ring-zinc-200">
              {pluralize(bookings.length, "visible request")}
            </p>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-800 transition hover:border-zinc-950 hover:text-zinc-950"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </button>
            </form>
          </div>
        </div>
        <p className="mt-3 text-sm text-zinc-500">Signed in as {adminEmail}</p>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metricCards.map((metric) => {
            const Icon = metric.icon;
            return (
              <article
                key={metric.key}
                className="rounded-lg border border-zinc-200 bg-white p-5"
              >
                <Icon className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <p className="mt-4 text-sm font-medium text-zinc-500">
                  {metric.label}
                </p>
                <p className="mt-1 text-3xl font-bold text-zinc-950">
                  {metrics[metric.key]}
                </p>
              </article>
            );
          })}
        </section>

        <nav
          className="mt-6 flex flex-wrap gap-2"
          aria-label="Booking status filters"
        >
          <Link
            href="/admin"
            className={cn(
              "rounded-md px-3 py-2 text-sm font-semibold ring-1",
              statusFilter === "ALL"
                ? "bg-zinc-950 text-white ring-zinc-950"
                : "bg-white text-zinc-700 ring-zinc-200 hover:text-zinc-950",
            )}
          >
            All
          </Link>
          {bookingStatuses.map((status) => (
            <Link
              key={status.value}
              href={`/admin?status=${status.value}`}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-semibold ring-1",
                statusFilter === status.value
                  ? "bg-zinc-950 text-white ring-zinc-950"
                  : "bg-white text-zinc-700 ring-zinc-200 hover:text-zinc-950",
              )}
            >
              {status.label}
            </Link>
          ))}
        </nav>

        <section className="mt-6 grid gap-4">
          {bookings.length === 0 ? (
            <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center">
              <p className="text-lg font-semibold text-zinc-950">
                No bookings match this filter.
              </p>
              <p className="mt-2 text-sm text-zinc-600">
                Submit a demo request from the public page or change filters.
              </p>
            </div>
          ) : (
            bookings.map((booking) => {
              const status = getBookingStatusMeta(booking.status);
              const wasUpdated = updatedBookingId === booking.id;

              return (
                <article
                  key={booking.id}
                  className={cn(
                    "rounded-lg border bg-white p-5 shadow-sm",
                    wasUpdated
                      ? "border-teal-400 ring-2 ring-teal-100"
                      : "border-zinc-200",
                  )}
                >
                  <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-xl font-bold text-zinc-950">
                          {booking.customerName}
                        </h2>
                        <span
                          className={cn(
                            "rounded-md px-2.5 py-1 text-xs font-bold ring-1",
                            status.tone,
                          )}
                        >
                          {status.label}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-zinc-600">
                        {getServiceLabel(booking.serviceId)} ·{" "}
                        {formatDate(booking.preferredDate)} at{" "}
                        {getTimeSlotLabel(booking.preferredTime)}
                      </p>
                      <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-700">
                        {booking.notes}
                      </p>

                      <div className="mt-4 grid gap-2 text-sm text-zinc-600 sm:grid-cols-2">
                        <p>Email: {booking.email ?? "not provided"}</p>
                        <p>Phone: {booking.phone ?? "not provided"}</p>
                        <p>
                          Preferred:{" "}
                          {
                            contactMethodLabels[
                              booking.preferredContactMethod as keyof typeof contactMethodLabels
                            ]
                          }
                        </p>
                        <p>Source: {booking.source}</p>
                      </div>
                      <p className="mt-4 text-xs font-medium uppercase tracking-normal text-zinc-400">
                        Requested {formatDateTime(booking.createdAt)}
                      </p>
                    </div>

                    <form
                      action={updateBookingStatusAction}
                      className="grid content-start gap-3 rounded-lg bg-zinc-50 p-4 ring-1 ring-zinc-200"
                    >
                      <input type="hidden" name="bookingId" value={booking.id} />
                      <label className="grid gap-2 text-sm font-semibold text-zinc-900">
                        Status
                        <select
                          name="status"
                          defaultValue={booking.status}
                          className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-sm font-normal text-zinc-950 outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100"
                        >
                          {bookingStatuses.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button
                        type="submit"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-teal-800"
                      >
                        <Save className="h-4 w-4" aria-hidden="true" />
                        Save status
                      </button>
                    </form>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>
    </main>
  );
}
