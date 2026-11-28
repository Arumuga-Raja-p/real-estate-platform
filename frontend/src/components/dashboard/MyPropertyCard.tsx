"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { PropertyStatusBadge } from "@/components/property/PropertyStatusBadge";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { Button } from "@/components/ui/button";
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
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-background-subtle">
          {property.images[0] ? (
            <Image src={property.images[0].url} alt={property.title} fill sizes="64px" className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-foreground-muted">
              No image
            </div>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <Link href={`/properties/${property.id}`} className="font-medium text-foreground hover:text-emerald hover:underline">
              {property.title}
            </Link>
            <PropertyStatusBadge status={property.status} />
          </div>
          <p className="text-sm text-foreground-muted">
            {property.locality}, {property.city}
          </p>
          <PropertyPrice price={property.price} className="text-sm font-semibold text-navy" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {error && <p className="text-sm text-error">{error}</p>}
        <Link href={`/edit-property/${property.id}`} className="text-sm font-medium text-emerald hover:underline">
          Edit
        </Link>
        <Button type="button" variant="outline" size="sm" disabled={isDeleting} onClick={handleDelete}>
          {isDeleting && <Loader2 className="size-4 animate-spin" />}
          {isDeleting ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </div>
  );
}
