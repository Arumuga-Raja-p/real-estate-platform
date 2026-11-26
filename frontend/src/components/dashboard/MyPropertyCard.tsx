"use client";

import { useState } from "react";
import Link from "next/link";
import { PropertyStatusBadge } from "@/components/property/PropertyStatusBadge";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { Button } from "@/components/ui/Button";
import { deleteProperty } from "@/services/propertyService";
import { ApiError } from "@/lib/apiClient";
import type { Property } from "@/types/property";

export function MyPropertyCard({
  property,
  accessToken,
  onDeleted,
}: {
  property: Property;
  accessToken: string;
  onDeleted: (id: string) => void;
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    // A native confirm(), not a custom modal - this is the one destructive
    // action in the dashboard, so a full Modal/ConfirmDialog component
    // wasn't built just for this single use.
    if (!window.confirm(`Delete "${property.title}"? This can't be undone.`)) return;

    setIsDeleting(true);
    setError(null);
    try {
      await deleteProperty(property.id, accessToken);
      onDeleted(property.id);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to delete");
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 rounded border border-border p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center overflow-hidden rounded bg-background-subtle text-xs text-foreground-muted">
          {property.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element -- previewing a remote Cloudinary URL
            <img src={property.images[0].url} alt={property.title} className="h-full w-full object-cover" />
          ) : (
            "No image"
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <Link href={`/properties/${property.id}`} className="font-medium text-foreground hover:underline">
              {property.title}
            </Link>
            <PropertyStatusBadge status={property.status} />
          </div>
          <p className="text-sm text-foreground-muted">
            {property.locality}, {property.city}
          </p>
          <PropertyPrice price={property.price} className="text-sm font-semibold text-primary" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {error && <p className="text-sm text-error">{error}</p>}
        <Link href={`/edit-property/${property.id}`} className="text-sm text-primary hover:underline">
          Edit
        </Link>
        <Button type="button" variant="outline" size="sm" disabled={isDeleting} onClick={handleDelete}>
          {isDeleting ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </div>
  );
}
