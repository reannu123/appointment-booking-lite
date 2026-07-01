CREATE TABLE IF NOT EXISTS "Booking" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "customerName" TEXT NOT NULL,
  "email" TEXT,
  "phone" TEXT,
  "serviceId" TEXT NOT NULL,
  "preferredDate" TEXT NOT NULL,
  "preferredTime" TEXT NOT NULL,
  "preferredContactMethod" TEXT NOT NULL,
  "notes" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'REQUESTED',
  "source" TEXT NOT NULL DEFAULT 'website',
  "ipHash" TEXT,
  "userAgent" TEXT,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "Booking_status_preferredDate_preferredTime_idx"
ON "Booking"("status", "preferredDate", "preferredTime");

CREATE INDEX IF NOT EXISTS "Booking_preferredDate_preferredTime_idx"
ON "Booking"("preferredDate", "preferredTime");

CREATE INDEX IF NOT EXISTS "Booking_createdAt_idx"
ON "Booking"("createdAt");
