export const bookingStatuses = [
  {
    value: "REQUESTED",
    label: "Requested",
    tone: "bg-sky-50 text-sky-800 ring-sky-200",
  },
  {
    value: "CONFIRMED",
    label: "Confirmed",
    tone: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  },
  {
    value: "DECLINED",
    label: "Declined",
    tone: "bg-rose-50 text-rose-800 ring-rose-200",
  },
  {
    value: "COMPLETED",
    label: "Completed",
    tone: "bg-indigo-50 text-indigo-800 ring-indigo-200",
  },
  {
    value: "CANCELED",
    label: "Canceled",
    tone: "bg-zinc-100 text-zinc-700 ring-zinc-200",
  },
] as const;

export type BookingStatus = (typeof bookingStatuses)[number]["value"];

export const bookingStatusValues = bookingStatuses.map((status) => status.value) as [
  BookingStatus,
  ...BookingStatus[],
];

const transitions: Record<BookingStatus, BookingStatus[]> = {
  REQUESTED: ["REQUESTED", "CONFIRMED", "DECLINED", "CANCELED"],
  CONFIRMED: ["CONFIRMED", "COMPLETED", "CANCELED"],
  DECLINED: ["DECLINED", "REQUESTED"],
  COMPLETED: ["COMPLETED"],
  CANCELED: ["CANCELED", "REQUESTED"],
};

export function isBookingStatus(value: string): value is BookingStatus {
  return bookingStatuses.some((status) => status.value === value);
}

export function canTransitionBookingStatus(
  from: BookingStatus,
  to: BookingStatus,
) {
  return transitions[from].includes(to);
}

export function getBookingStatusMeta(value: string) {
  return (
    bookingStatuses.find((status) => status.value === value) ??
    bookingStatuses[0]
  );
}
