# Case-Study Note

## Client Problem

A small salon or wellness studio can receive appointment requests from calls,
DMs, walk-ins, and a static website at the same time. Without a simple intake
queue, staff can lose track of requested slots or confirm appointments without
enough context.

## Solution

Appointment Booking Lite gives Luma Salon & Wellness a focused request flow:

- Public service menu
- Validated appointment request form
- Simple availability rules
- SQLite-backed booking persistence
- Protected admin booking desk
- Status workflow for requested, confirmed, declined, completed, and canceled
  bookings
- Seed/reset path for demo scenarios
- Local Docker and production-like Compose setup

## Delivery Choices

- **Next.js App Router:** keeps the public booking page and admin desk in one
  deployable app.
- **Prisma + SQLite:** gives a real persistence layer while staying easy to
  clone and reset.
- **Server Actions and route handlers:** support both form submissions and a
  JSON booking API.
- **Single-account admin login:** protects the workflow without turning v1 into
  a multi-user auth product.
- **Manual confirmation:** keeps the business workflow realistic while avoiding
  calendar sync and staff scheduling complexity.

## Result

The v1 demonstrates a sellable local-business workflow: customers can request a
service slot, and staff can review and resolve each request from a compact
admin desk.

## Tradeoffs

- A real client would need chosen contact delivery, such as email or SMS.
- Public production use should add managed backups, stronger abuse controls,
  and real operational monitoring.
- Multi-staff scheduling, live availability locking, deposits, reminders, and
  customer accounts are intentionally outside v1.

## Portfolio Role

This project is the second dummy-client showcase after Business Frontpage +
Lead Capture. It supports freelance positioning around appointment workflows,
small admin tools, local-business operations, Dockerized delivery, and
maintenance retainers.
