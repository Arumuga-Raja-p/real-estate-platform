"use client";

import { useAuth } from "@/hooks/useAuth";

export function DashboardHeader() {
  const { user } = useAuth();

  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-foreground">Welcome, {user?.name}</h1>
      <p className="text-sm text-foreground-muted">
        Manage your listings, track buyer messages, and update your profile.
      </p>
    </div>
  );
}
