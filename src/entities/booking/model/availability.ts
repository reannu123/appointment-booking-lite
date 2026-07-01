import { closedWeekdays, timeSlotIds } from "@/shared/config/site";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export function parseDateOnly(value: string) {
  if (!datePattern.test(value)) {
    return null;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function isClosedWeekday(date: Date) {
  return (closedWeekdays as readonly number[]).includes(date.getDay());
}

export function isSupportedTimeSlot(value: string) {
  return (timeSlotIds as readonly string[]).includes(value);
}

export function validateBookingSlot(dateValue: string, timeValue: string) {
  const date = parseDateOnly(dateValue);

  if (!date) {
    return { ok: false, reason: "Choose a valid date." };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (date < today) {
    return { ok: false, reason: "Choose today or a future date." };
  }

  if (isClosedWeekday(date)) {
    return {
      ok: false,
      reason: "Luma accepts v1 booking requests Tuesday through Saturday.",
    };
  }

  if (!isSupportedTimeSlot(timeValue)) {
    return { ok: false, reason: "Choose one of the available time slots." };
  }

  return { ok: true, reason: null };
}
