# Appointment Booking Lite

A compact Next.js showcase for a dummy local service business. The app proves a
practical appointment-request workflow: customers request a service slot, and
staff review, confirm, decline, complete, or cancel bookings from a protected
admin desk.

## Dummy Client

- **Business:** Luma Salon & Wellness
- **Client type:** Independent salon and light wellness studio
- **Audience:** Local customers booking hair, nail, facial, brow, and short
  wellness appointments
- **Primary buyer:** Owner-operator or small front-desk team at an
  appointment-based service business
- **Workflow:** public request form -> server validation -> SQLite booking ->
  protected admin desk -> status update

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Prisma 6 with SQLite
- Zod validation
- Vitest unit tests
- Playwright browser smoke test
- Docker and Docker Compose
- GitHub Actions CI and GHCR image publishing

The source uses a light FSD-style layout:

- `src/app`: Next.js routes and metadata files
- `src/widgets`: assembled public and admin surfaces
- `src/features`: form actions and admin mutations
- `src/entities`: booking domain model, validation, and persistence services
- `src/shared`: config, utilities, security helpers, and database client

## Local Setup

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

The local admin desk is available at `/admin`. Demo login:

- Email: `admin@luma.example`
- Password: `local-demo-admin`

## Verification

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

For browser coverage:

```bash
npm run test:e2e
```

For a local production-style run:

```bash
npm run build
npm run start
```

The `start` script prepares the local standalone assets, ensures the SQLite
schema exists, and starts the Next.js standalone server.

## Deployment Target

The selected public deployment target is:

- Public URL: `https://booking.reannu.dev`
- Image: `ghcr.io/reannu123/appointment-booking-lite:main`
- Host: `pm-docker`
- Host port: `3026`
- Health check: `/api/health`

Deployment config lives in `deploy.pm-docker.yaml` and `compose.deploy.yaml`.
The live deployment uses a persisted SQLite directory under
`/docker/appdata/appointment-booking-lite/sqlite`. The production container
runs as UID/GID `1001`, so that host directory must be writable by `1001:1001`
before the service starts.

## API

`POST /api/bookings` accepts JSON or multipart form data using the same
validation rules as the public form.

Required fields:

- `customerName`
- `serviceId`
- `preferredDate`
- `preferredTime`
- `preferredContactMethod`
- `notes`
- `privacyConsent`
- At least one of `email` or `phone`

Supported status values:

- Requested
- Confirmed
- Declined
- Completed
- Canceled

## Documentation

- [Dummy-client brief](docs/dummy-client-brief.md)
- [Case-study note](docs/case-study.md)
- [Self-hosting notes](docs/self-hosting.md)

## Screenshots

![Homepage desktop](docs/screenshots/home-desktop.png)

![Homepage mobile](docs/screenshots/home-mobile.png)

![Admin booking desk](docs/screenshots/admin-booking-desk.png)

## Known Limits

- Booking is staff-reviewed; slots are not automatically confirmed.
- Availability is simple: Tuesday through Saturday, fixed request slots.
- There is no calendar sync, SMS, email delivery, payment, deposit, or
  multi-staff scheduling in v1.
- Admin access is a single-account login backed by an env-stored password hash.
- SQLite is selected for the first local/demo deployment. Use a managed
  database when multi-instance hosting, backups, or higher reliability matter.
- `npm audit --omit=dev` reports a moderate advisory in Next 16.2.9's bundled
  PostCSS dependency. Next 16.2.9 is npm's latest stable Next release as of the
  2026-07-01 verification pass, and npm's force fix would downgrade Next, so
  track the next stable framework patch instead of forcing the audit fix.
