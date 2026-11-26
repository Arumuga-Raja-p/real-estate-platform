import { apiFetch } from "@/lib/apiClient";
import type { AuthResult, User } from "@/types/auth";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export function registerRequest(payload: RegisterPayload) {
  return apiFetch<AuthResult>("/api/auth/register", { method: "POST", body: payload });
}

export function loginRequest(payload: LoginPayload) {
  return apiFetch<AuthResult>("/api/auth/login", { method: "POST", body: payload });
}

// Uses the httpOnly refresh cookie (sent automatically via credentials:
// "include") to mint a new access token - no body needed.
export function refreshRequest() {
  return apiFetch<{ accessToken: string }>("/api/auth/refresh", { method: "POST" });
}

export function logoutRequest() {
  return apiFetch<null>("/api/auth/logout", { method: "POST" });
}

export function meRequest(accessToken: string) {
  return apiFetch<{ user: User }>("/api/auth/me", { accessToken });
}
