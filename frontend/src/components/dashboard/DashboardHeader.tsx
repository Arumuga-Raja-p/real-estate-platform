"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";

export function DashboardHeader() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome, {user?.name}</h1>
        <p className="text-sm text-foreground-muted">
          Manage your listings and track buyer inquiries.
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={async () => {
          await logout();
          router.push("/");
        }}
      >
        Log out
      </Button>
    </div>
  );
}
