"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Loader2, MapPin, Pencil, Trash2 } from "lucide-react";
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
  onUpdated,
  index = 0,
}: {
  property: Property;
  accessToken: string;
  onDeleted: (id: string) => void;
  onUpdated?: (updated: Property) => void;
  index?: number;
}) {
  const reduceMotion = useReducedMotion();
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
      <motion.div
        layout
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.2) }}
        className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald/35 hover:shadow-[0_10px_28px_rgba(23,59,101,0.08)] sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-3.5">
          <Link
            href={`/properties/${property.id}`}
            className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-background-subtle ring-1 ring-border/70"
          >
            {property.images[0] ? (
              <Image
                src={property.images[0].url}
                alt={property.title}
                fill
                sizes="64px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-foreground-muted">
                No image
              </div>
            )}
          </Link>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/properties/${property.id}`}
                className="truncate font-semibold text-navy transition-colors hover:text-emerald hover:underline"
              >
                {property.title}
              </Link>
              <PropertyStatusBadge status={property.status} />
            </div>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-foreground-muted sm:text-sm">
              <MapPin size={12} className="shrink-0 text-emerald" />
              {property.locality}, {property.city}
            </p>
            <PropertyPrice price={property.price} className="mt-0.5 text-sm font-bold text-navy" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/properties/${property.id}`}
            aria-label={`View ${property.title}`}
            className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background-subtle text-foreground-muted transition-colors hover:border-navy/25 hover:text-navy"
            title="View listing"
          >
            <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            onClick={() => openEditModal(property, onUpdated)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald/25 bg-emerald/10 px-3 py-1.5 text-xs font-semibold text-emerald transition-all hover:bg-emerald/15 active:scale-95"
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
            className="gap-1.5 border-red-200 text-red-600 transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-700 active:scale-95"
          >
            <Trash2 size={13} />
            Delete
          </Button>
        </div>
      </motion.div>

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
