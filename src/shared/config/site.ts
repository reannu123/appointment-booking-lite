export const serviceIds = [
  "cut-style",
  "color-consult",
  "nail-care",
  "facial-brow",
  "massage-refresh",
] as const;

export type ServiceId = (typeof serviceIds)[number];

export const services: Array<{
  id: ServiceId;
  title: string;
  duration: string;
  price: string;
  description: string;
}> = [
  {
    id: "cut-style",
    title: "Cut & Style",
    duration: "60 min",
    price: "from PHP 900",
    description:
      "A consult-led haircut and finish for everyday polish or an upcoming event.",
  },
  {
    id: "color-consult",
    title: "Color Consultation",
    duration: "90 min",
    price: "from PHP 1,400",
    description:
      "A low-risk planning session for color goals, maintenance, and timing.",
  },
  {
    id: "nail-care",
    title: "Nail Care",
    duration: "75 min",
    price: "from PHP 750",
    description:
      "A tidy manicure or pedicure appointment for regular self-care.",
  },
  {
    id: "facial-brow",
    title: "Facial & Brow",
    duration: "75 min",
    price: "from PHP 1,100",
    description:
      "A calm skin refresh with optional brow shaping for a compact visit.",
  },
  {
    id: "massage-refresh",
    title: "Massage Refresh",
    duration: "60 min",
    price: "from PHP 1,200",
    description:
      "A short recovery session for clients who need relief without a full spa day.",
  },
];

export const contactMethodIds = ["email", "phone", "either"] as const;
export type ContactMethodId = (typeof contactMethodIds)[number];

export const contactMethodLabels: Record<ContactMethodId, string> = {
  email: "Email",
  phone: "Phone",
  either: "Either is fine",
};

export const timeSlotIds = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"] as const;
export type TimeSlotId = (typeof timeSlotIds)[number];

export const closedWeekdays = [0, 1] as const;

export const siteConfig = {
  name: "Luma Salon & Wellness",
  shortName: "Luma",
  tagline: "Appointment requests for calm salon days",
  description:
    "A demo booking-request workflow for a local salon and wellness studio.",
  location: "Metro Manila",
  phone: "+63 917 555 0144",
  email: "hello@luma.example",
  adminEmail: "admin@luma.example",
  services,
  hours: "Tuesday to Saturday, 10:00 AM to 6:00 PM",
};

export function getService(id: string) {
  return services.find((service) => service.id === id);
}

export function getServiceLabel(id: string) {
  return getService(id)?.title ?? id;
}

export function getTimeSlotLabel(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  const date = new Date();
  date.setHours(hour, minute, 0, 0);

  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}
