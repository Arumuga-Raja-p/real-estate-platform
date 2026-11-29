"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Trash2 } from "lucide-react";
import { PropertyStatusBadge } from "@/components/property/PropertyStatusBadge";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { useCreatePropertyModal } from "@/components/property/CreatePropertyModal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  const router = useRouter();
  const { openEditModal } = useCreatePropertyModal();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    setError(null);
    try {
      await deleteProperty(property.id, accessToken);
      setConfirmOpen(false);
      onDeleted(property.id);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to delete");
      setIsDeleting(false);
    }
  };

  return (
    <>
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

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openEditModal(property, () => router.refresh())}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald/25 bg-emerald/10 px-3 py-1.5 text-xs font-semibold text-emerald transition-colors hover:bg-emerald/15"
          >
            <Pencil size={13} />
            Edit
          </button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isDeleting}
            onClick={() => {
              setError(null);
              setConfirmOpen(true);
            }}
            className="gap-1.5 border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 size={13} />
            Delete
          </Button>
        </div>
      </div>

      {/* Custom Delete Confirmation Popup */}
      <Dialog open={confirmOpen} onOpenChange={(next) => !isDeleting && setConfirmOpen(next)}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-navy/45 backdrop-blur-xs"
          className="rounded-2xl border border-border bg-white p-6 text-center shadow-2xl sm:max-w-sm"
        >
          <DialogHeader className="items-center text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-red-50 text-red-600 ring-4 ring-red-50/70">
              <Trash2 size={22} />
            </span>
            <DialogTitle className="mt-2 text-lg font-bold text-navy">
              Delete property?
            </DialogTitle>
            <DialogDescription className="text-sm text-foreground-muted">
              Are you sure you want to delete <span className="font-semibold text-foreground">&ldquo;{property.title}&rdquo;</span>? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          <div className="mt-2 flex items-center justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={isDeleting}
              onClick={() => setConfirmOpen(false)}
              className="flex-1 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={isDeleting}
              onClick={handleConfirmDelete}
              className="flex-1 gap-1.5 rounded-xl bg-red-600 font-semibold text-white shadow-sm hover:bg-red-700"
            >
              {isDeleting ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
