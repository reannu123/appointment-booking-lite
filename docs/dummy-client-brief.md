# Dummy-Client Brief

## Client

- **Name:** Luma Salon & Wellness
- **Type:** Independent salon and light wellness studio
- **Location focus:** Quezon City, Pasig, Mandaluyong, Taguig, and nearby Metro
  Manila neighborhoods
- **Primary buyer:** Owner-operator or small front-desk team at a local salon,
  spa, nail studio, tutor studio, repair shop, or similar appointment-based
  service business

## Business Goal

Luma needs a small appointment-request system that gives customers a clear way
to ask for a service slot and gives the business owner a calmer admin queue
than scattered DMs, calls, and spreadsheet notes.

The goal is not instant confirmed scheduling. The v1 proves a practical booking
request workflow: customers submit a preferred service, date, and time; staff
review the request; staff confirm, decline, complete, or cancel the booking.

## Target Buyer

The target buyer is a local service business that already receives inquiries
through social media, walk-ins, calls, or a static website, but loses time
manually tracking appointment requests.

This showcase is meant to support freelance offers around:

- Appointment request flows
- Owner/admin dashboards
- Lightweight internal operations tools
- Self-hostable or Dockerized business applications
- Maintenance and support retainers for small operational systems

## V1 Customer Workflow

1. Customer visits the booking page.
2. Customer chooses a service.
3. Customer chooses a preferred date and time slot from simple availability
   rules.
4. Customer provides name, email or phone, preferred contact method, and notes.
5. Customer submits the request and sees a confirmation state.
6. Staff follow up outside the app using the provided contact details.

## V1 Admin Workflow

1. Admin signs in with a single demo account.
2. Admin reviews requested bookings in a protected booking desk.
3. Admin filters bookings by status.
4. Admin confirms, declines, completes, or cancels requests.
5. Admin uses seeded demo data to inspect the workflow without external
   services.

## Services

- Cut & Style
- Color Consultation
- Nail Care
- Facial & Brow
- Massage Refresh

## Availability Boundary

V1 uses simple business rules instead of complex calendar logic:

- Open Tuesday through Saturday.
- Closed Sunday and Monday.
- Fixed request slots from 10:00 through 16:00.
- One booking request can be submitted per form submission.
- Staff resolve conflicts manually in the admin view.

## Tone

Warm, composed, practical, polished, and local. The app should feel like a
small business owner can understand it quickly and trust it with real
operations after a normal hardening pass.

## Non-Goals

- Online payments or deposits
- Automatic calendar sync
- Multi-staff scheduling
- Real-time slot locking
- SMS or email reminders
- Customer accounts
- Recurring appointments
- Multi-branch management
- Medical, legal, or regulated appointment workflows
- Full CRM behavior

Those are useful paid-project or later-showcase extensions. They would make the
dummy-client v1 too broad before the core booking request loop is presentable.
