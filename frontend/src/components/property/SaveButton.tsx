"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSavedProperties } from "@/hooks/useSavedProperties";

// The wishlist heart. Device-local only (see useSavedProperties) — the label
// makes that explicit so it's never mistaken for an account-wide save.
export function SaveButton({ propertyId, className }: { propertyId: string; className?: string }) {
  const { isSaved, toggleSaved } = useSavedProperties();
  const saved = isSaved(propertyId);

  return (
    <button
      type="button"
      title={saved ? "Remove from saved (this device only)" : "Save (this device only)"}
      aria-label={saved ? "Remove from saved properties" : "Save property"}
      aria-pressed={saved}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSaved(propertyId);
      }}
      className={cn(
        "flex size-9 items-center justify-center rounded-full bg-white/90 text-navy shadow-sm backdrop-blur transition-colors hover:bg-white",
        className
      )}
    >
      <motion.span
        key={saved ? "saved" : "unsaved"}
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <Heart className={cn("size-4", saved ? "fill-error text-error" : "text-navy")} />
      </motion.span>
    </button>
  );
}
