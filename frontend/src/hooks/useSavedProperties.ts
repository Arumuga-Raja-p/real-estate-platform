"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "savedPropertyIds";

// Real "wishlist" feature, but device-local only — the backend has no
// saved-property/wishlist endpoint (confirmed by a full repo grep), so this
// persists ids in localStorage instead of rendering a heart icon that does
// nothing. Labeled as device-local wherever it's shown in the UI.
function readStoredIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function useSavedProperties() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(readStoredIds());
  }, []);

  const persist = useCallback((next: string[]) => {
    setIds(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private browsing / storage disabled - the toggle still works for
      // this page view, it just won't survive a reload.
    }
  }, []);

  const isSaved = useCallback((id: string) => ids.includes(id), [ids]);

  const toggleSaved = useCallback(
    (id: string) => {
      persist(ids.includes(id) ? ids.filter((savedId) => savedId !== id) : [...ids, id]);
    },
    [ids, persist]
  );

  return { savedIds: ids, isSaved, toggleSaved };
}
