"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

export function AuthNav() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return <div className="h-9 w-20" aria-hidden />;
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="text-sm font-medium text-foreground-muted hover:text-foreground">
          {user.name}
        </Link>
        <button
          type="button"
          onClick={async () => {
            await logout();
            router.push("/");
          }}
          className={buttonVariants("outline", "sm")}
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <>
      <Link href="/login" className={buttonVariants("ghost", "sm")}>
        Log in
      </Link>
      <Link href="/create-property" className={buttonVariants("primary", "sm")}>
        List Property
      </Link>
    </>
  );
}
