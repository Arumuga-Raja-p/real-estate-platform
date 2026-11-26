import { createHash } from "crypto";

// Refresh tokens are high-entropy JWTs, not low-entropy secrets like passwords,
// so a fast deterministic hash (not bcrypt) is correct here: we need to look up
// a stored row by this hash on every refresh/logout, which bcrypt's per-call
// random salt makes impossible.
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
