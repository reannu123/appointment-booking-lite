"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  adminLoginSchema,
  readAdminLoginFormData,
  type AdminLoginState,
} from "@/entities/admin/model/schema";
import { checkRateLimit } from "@/shared/lib/rate-limit";
import { getClientIp } from "@/shared/lib/security";
import { clearAdminSession, setAdminSession } from "@/shared/lib/admin-session";
import { verifyPassword } from "@/shared/lib/password";

const localDemoPasswordHash =
  "scrypt:Y6gpgwisl6sK06LFmrxSng:U5XrmnS-77dXvTyDFnE3mASdL5f4Q998EkXDd4dhZ1vLw26ewX7WB1TJ0zz_X3-12vX0lEW45GdkGeoeWWplSw";

function genericLoginError(): AdminLoginState {
  return {
    status: "error",
    message: "The admin email or password is incorrect.",
  };
}

export async function loginAction(
  _previousState: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const parsed = adminLoginSchema.safeParse(readAdminLoginFormData(formData));

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const requestHeaders = await headers();
  const ip = getClientIp(requestHeaders);
  const rateLimit = checkRateLimit(`admin-login:${ip}`, 5, 10 * 60 * 1000);

  if (!rateLimit.allowed) {
    return {
      status: "error",
      message: `Too many login attempts. Try again in ${rateLimit.retryAfterSeconds} seconds.`,
    };
  }

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@luma.example";
  const adminPasswordHash =
    process.env.ADMIN_PASSWORD_HASH ??
    (process.env.NODE_ENV === "production" ? undefined : localDemoPasswordHash);

  if (!adminPasswordHash || parsed.data.email !== adminEmail) {
    return genericLoginError();
  }

  const passwordMatches = await verifyPassword(
    parsed.data.password,
    adminPasswordHash,
  );

  if (!passwordMatches) {
    return genericLoginError();
  }

  await setAdminSession(adminEmail);
  redirect("/admin");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}
