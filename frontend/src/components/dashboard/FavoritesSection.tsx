"use client";

import { useEffect, useState } from "react";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { EmptyDashboardState } from "@/components/dashboard/EmptyDashboardState";
import { useSavedProperties } from "@/hooks/useSavedProperties";
import { getProperty } from "@/services/propertyService";
import type { Property } from "@/types/property";

export function FavoritesSection() {
  const { savedIds } = useSavedProperties();
  const [properties, setProperties] = useState<Property[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled(savedIds.map((id) => getProperty(id))).then((results) => {
      if (cancelled) return;
      // A saved id can point at a listing that's since been removed - drop
      // those silently rather than erroring the whole favorites list.
      setProperties(
        results
          .filter((r): r is PromiseFulfilledResult<{ property: Property }> => r.status === "fulfilled")
          .map((r) => r.value.property)
      );
    });

    return () => {
      cancelled = true;
    };
  }, [savedIds]);

  if (properties === null) {
    return <p className="text-sm text-foreground-muted">Loading your favorites...</p>;
  }

  if (properties.length === 0) {
    return (
      <EmptyDashboardState
        title="No favorites yet"
        description="Tap the heart on any listing to save it here, on this device."
        actionHref="/properties"
        actionLabel="Browse properties"
      />
    );
  }

  return <PropertyGrid properties={properties} />;
}
