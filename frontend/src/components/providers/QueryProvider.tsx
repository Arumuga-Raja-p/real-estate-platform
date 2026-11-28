"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Wraps the app so any component can opt into useQuery/useMutation (dashboard
// mutations, location autocomplete). Server Components doing SSR data
// fetching (home, listings, property detail) never call useQuery at all —
// they keep using the existing services/*.ts fetch calls directly, so this
// provider being present doesn't change how those pages load data. See
// docs/ARCHITECTURE.md for the full client-vs-server fetching split.
export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
