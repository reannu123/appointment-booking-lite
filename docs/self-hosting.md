# Self-Hosting Notes

Appointment Booking Lite is designed to run locally with SQLite for a compact
portfolio demo. Use the Compose files for repeatable setup and for a later
home-server deployment.

## Development

```bash
cp .env.example .env
docker compose up --build
```

Open `http://localhost:3000`.

## Production-Like Local Run

```bash
cp .env.production.example .env
SEED_DEMO_DATA=true docker compose -f compose.prod.yaml up --build
```

The production image starts with `docker/entrypoint.sh`, prepares the SQLite
schema, optionally seeds demo data, and then starts the Next.js standalone
server.

## Data

The Compose files persist SQLite data in the `sqlite_data` volume. Reset by
removing the volume or running the local database reset command outside Docker:

```bash
npm run db:reset
npm run db:seed
```

## V1 Limits

- SQLite is appropriate for this single-process demo, not for multi-instance
  production.
- Admin auth is a single-account password-hash flow.
- There is no external email, SMS, or calendar provider in v1.
