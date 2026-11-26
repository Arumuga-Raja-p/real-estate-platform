"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

// The access token lives only in memory (see AuthProvider), so route
// protection can't happen server-side here - it's a client-side redirect
// once we know, post-silent-refresh, whether the user is actually logged in.
export function useRequireAuth() {
  const { user, accessToken, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [isLoading, user, router]);

  return { user, accessToken, isLoading };
}
