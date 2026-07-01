import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function toDateString(offsetDays) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

function nextOpenDate(offset = 1) {
  for (let day = offset; day < offset + 14; day += 1) {
    const date = new Date();
    date.setDate(date.getDate() + day);
    const weekday = date.getDay();

    if (weekday !== 0 && weekday !== 1) {
      return toDateString(day);
    }
  }

  throw new Error("Could not find an open seed date.");
}

const demoBookings = [
  {
    customerName: "Mara Santos",
    email: "mara@example.com",
    phone: "+63 917 555 0101",
    serviceId: "cut-style",
    preferredDate: nextOpenDate(1),
    preferredTime: "10:00",
    preferredContactMethod: "email",
    notes: "First visit. Looking for a shoulder-length cut before a work event.",
    status: "REQUESTED",
    source: "seed",
  },
  {
    customerName: "Ramon Lee",
    email: "ramon@example.com",
    phone: "+63 998 555 0199",
    serviceId: "massage-refresh",
    preferredDate: nextOpenDate(2),
    preferredTime: "14:00",
    preferredContactMethod: "phone",
    notes: "Prefers a weekday afternoon slot and will confirm by phone.",
    status: "CONFIRMED",
    source: "seed",
  },
  {
    customerName: "Alyssa Cruz",
    email: "alyssa@example.com",
    phone: null,
    serviceId: "color-consult",
    preferredDate: nextOpenDate(3),
    preferredTime: "11:00",
    preferredContactMethod: "email",
    notes: "Wants a low-maintenance color consult before booking full service.",
    status: "COMPLETED",
    source: "seed",
  },
];

async function main() {
  await prisma.booking.deleteMany();

  for (const booking of demoBookings) {
    await prisma.booking.create({ data: booking });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
