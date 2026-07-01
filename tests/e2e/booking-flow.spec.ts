import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";

const adminEmail = process.env.ADMIN_EMAIL ?? "admin@luma.example";
const adminPassword = process.env.ADMIN_PASSWORD ?? "local-demo-admin";

function nextOpenDate() {
  for (let offset = 1; offset < 14; offset += 1) {
    const date = new Date();
    date.setDate(date.getDate() + offset);

    if (date.getDay() !== 0 && date.getDay() !== 1) {
      return date.toISOString().slice(0, 10);
    }
  }

  throw new Error("No open date found.");
}

test("visitor submits an appointment request and admin can see it", async ({
  page,
}, testInfo) => {
  const uniqueId = `${testInfo.project.name}-${randomUUID().slice(0, 8)}`;
  const visitorName = `E2E Client ${uniqueId}`;

  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Luma Salon & Wellness" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Request a slot" }).click();
  await page.getByLabel("Full name").fill(visitorName);
  await page.getByLabel("Service").selectOption("cut-style");
  await page.getByLabel("Preferred date").fill(nextOpenDate());
  await page.getByLabel("Preferred time").selectOption("10:00");
  await page
    .getByRole("textbox", { name: "Email" })
    .fill(`e2e-${uniqueId}@example.com`);
  await page.getByRole("radio", { name: "Email" }).check();
  await page
    .getByLabel("Appointment notes")
    .fill("Please confirm a simple cut and style for a demo appointment.");
  await page.getByLabel(/Luma may contact me/).check();
  await page.getByRole("button", { name: "Request appointment" }).click();

  await expect(page.getByText("Appointment request received.")).toBeVisible();

  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.getByRole("textbox", { name: "Admin email" }).fill(adminEmail);
  await page.getByLabel("Password").fill(adminPassword);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "Booking desk" })).toBeVisible();
  await expect(page.getByRole("heading", { name: visitorName })).toBeVisible();
});
