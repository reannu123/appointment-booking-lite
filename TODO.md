# Project TODO

Last updated: 2026-07-01

## Project

- Name: Appointment Booking Lite
- Path: `/home/reannu123/Projects/portfolio/appointment-booking-lite`
- Status: complete
- Stage: showcase new build
- Portfolio role: Service-business appointment workflow showing availability,
  booking requests, admin controls, confirmation, and a simple dashboard.

## Work Categories

Use one primary category label on executable tasks:

- `[Dev]`: application code, features, data models, frontend/backend behavior.
- `[DevOps]`: deployment, Docker, CI/CD, DNS, reverse proxy, hosting,
  environment/secrets, monitoring, backups, and production smoke checks.
- `[Docs]`: README, setup guides, deployment notes, screenshots, case studies,
  and handoff material.
- `[QA]`: tests, lint/typecheck, bug reproduction, verification, and regression
  checks.
- `[Design/UX]`: visual polish, layout, interaction flow, accessibility, and
  user-facing content structure.
- `[Business/Ops]`: offers, outreach, portfolio positioning, client workflow,
  retainers, and admin/process work.

## Current Milestone

Completed a runnable v1 demo that proves a local service business can accept
appointment requests, review them in an admin view, and communicate a clear
booking status without payments, calendar sync, or multi-staff scheduling.

## Definition Of Done

- [x] Another developer can configure and run the project from documented
      examples.
- [x] A customer can choose a service, request a date/time, submit contact
      details, and see a confirmation state.
- [x] Admin can view booking requests, confirm or decline them, and see the
      day's schedule or request queue.
- [x] Availability rules and seeded demo scenarios make the workflow easy to
      inspect without external services.
- [x] Validation, authorization checks, and automated tests cover the critical
      booking paths.
- [x] Setup, purpose, stack, limitations, and future improvements are
      documented.
- [x] Portfolio-facing proof is present: screenshots, case-study notes, and a
      clear demo/reset path.
- [x] Docker or Compose support exists when it improves repeatability.

## Now

Keep no more than three tasks here.

- [x] [Business/Ops] Write the v1 dummy-client brief, target buyer, workflow
      boundaries, and explicit non-goals.
- [x] [Dev] Scaffold the application with a chosen stack, `.env.example`, and a
      first runnable homepage or health check.
- [x] [Dev] Define the booking domain model for services, availability windows,
      booking requests, and status transitions.

## Next

- [x] [Design/UX] Design the public booking flow and compact admin workflow.
- [x] [Dev] Implement the customer booking request flow with validation.
- [x] [Dev] Implement the admin request queue with confirm/decline actions.
- [x] [QA] Add tests for request validation and status transitions.
- [x] [Docs] Document setup, verification, demo data, limitations, and the
      portfolio case-study angle.
- [x] [DevOps] Add Docker/Compose and deployment notes when the app has a
      stable runnable shape.

## Later

- [ ] [Dev] Calendar sync.
- [ ] [Dev] Payments or deposits.
- [ ] [Dev] SMS reminders.
- [ ] [Dev] Multi-staff scheduling.
- [ ] [Dev] Customer accounts.
- [ ] [Dev] Re-run `npm audit --omit=dev` and upgrade Next when a stable
      release resolves its bundled PostCSS advisory.

## Blocked

- None for the public v1 stopping point.

## Done

- 2026-07-01: Project activated after verifying no existing local Appointment
  Booking Lite directory was present.
- 2026-07-01: Defined the Luma Salon & Wellness dummy-client brief, target
  buyer, v1 customer/admin workflows, availability boundary, and non-goals in
  `docs/dummy-client-brief.md`.
- 2026-07-01: Built the local v1 with Next.js 16, React 19, TypeScript,
  Tailwind, Prisma/SQLite, service catalog, availability validation, customer
  booking form, JSON booking API, single-account admin login, booking desk,
  status transitions, seed/reset scripts, screenshots, docs, local CI workflow
  file, Docker, and Compose support.
- 2026-07-01 verification: `npm run verify` passed, covering lint, typecheck,
  8 Vitest unit tests, Prisma generation, and production build.
- 2026-07-01 browser verification: `npm run test:e2e` passed on Chromium
  desktop and mobile, submitting a booking request and confirming it appeared
  in the protected admin desk.
- 2026-07-01 Docker verification: `docker compose config --quiet`,
  `docker compose -f compose.prod.yaml config --quiet`, and a production
  Docker smoke on port 3023 passed; `/api/health` returned `ok`, and the smoke
  stack was cleaned up.
- 2026-07-01 GitHub/GHCR verification: public repository created and pushed at
  `https://github.com/reannu123/appointment-booking-lite`; CI run
  `28522853390` passed `verify` and `publish-image`; GHCR published
  `ghcr.io/reannu123/appointment-booking-lite:main`.
- 2026-07-01 deployment verification: `pm-docker` Compose service
  `appointment-booking-lite-app-1` is healthy on host port `3026`, local
  `/api/health` returns `ok`, NPM proxy host `33` routes
  `booking.reannu.dev` to `192.168.0.125:3026`, and the public demo renders at
  `https://booking.reannu.dev/`.
- 2026-07-01 dashboard/portfolio verification: Homepage includes Appointment
  Booking Lite under Portfolio Apps after backup
  `/docker/appdata/homepage/backups/*.20260701-141948.bak`; the legacy
  portfolio website source was updated with the booking demo card and pushed
  in commit `edb9836`.
