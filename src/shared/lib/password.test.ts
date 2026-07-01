import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/shared/lib/password";

describe("password hashing", () => {
  it("verifies the original password only", async () => {
    const hash = await hashPassword("local-demo-admin");

    await expect(verifyPassword("local-demo-admin", hash)).resolves.toBe(true);
    await expect(verifyPassword("wrong-password", hash)).resolves.toBe(false);
  });
});
