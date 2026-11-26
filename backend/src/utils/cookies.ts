import { Response } from "express";
import { env } from "../config/env";
import { REFRESH_TOKEN_TTL_SECONDS } from "./jwt";

const REFRESH_COOKIE_NAME = "refreshToken";
// Scoped to /api/auth so the browser only sends this cookie to the auth
// endpoints that actually need it (refresh, logout), not every request.
const REFRESH_COOKIE_PATH = "/api/auth";

export function setRefreshCookie(res: Response, token: string) {
  res.cookie(REFRESH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    // Frontend (Vercel) and backend (Render) are different domains in
    // production, so the cookie needs SameSite=None there; same-site "lax"
    // is fine (and simpler) for local dev where both run on localhost.
    sameSite: env.NODE_ENV === "production" ? "none" : "lax",
    path: REFRESH_COOKIE_PATH,
    maxAge: REFRESH_TOKEN_TTL_SECONDS * 1000,
  });
}

export function clearRefreshCookie(res: Response) {
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: env.NODE_ENV === "production" ? "none" : "lax",
    path: REFRESH_COOKIE_PATH,
  });
}

export { REFRESH_COOKIE_NAME };
