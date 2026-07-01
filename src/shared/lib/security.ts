import crypto from "node:crypto";

export function getClientIp(headers: Headers) {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headers.get("x-real-ip") ??
    "unknown"
  );
}

export function hashIp(ip: string) {
  return crypto.createHash("sha256").update(ip).digest("hex");
}
