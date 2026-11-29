"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { MyPropertyCard } from "@/components/dashboard/MyPropertyCard";
import { EmptyDashboardState } from "@/components/dashboard/EmptyDashboardState";
import { useCreatePropertyModal } from "@/components/property/CreatePropertyModal";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Property } from "@/types/property";

type StatusFilter = "ALL" | "ACTIVE" | "INACTIVE";

export function MyProperties({
  properties,
  accessToken,
  onDeleted,
  onUpdated,
}: {
  properties: Property[];
  accessToken: string;
  onDeleted: (id: string) => void;
  onUpdated?: (updated: Property) => void;
}) {
  const { openModal } = useCreatePropertyModal();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE" ? p.status === "ACTIVE" : p.status !== "ACTIVE");
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.locality.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [properties, query, statusFilter]);

  if (properties.length === 0) {
    return (
      <EmptyDashboardState
        title="You haven't listed any properties yet"
        description="Create your first listing to start reaching buyers."
        onAction={openModal}
        actionLabel="List a property"
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Interactive Filter & Quick Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your listings..."
            aria-label="Search your listings"
            className="h-9 rounded-xl pl-9 text-sm"
          />
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Filter by status">
          {(
            [
              { key: "ALL", label: "All" },
              { key: "ACTIVE", label: "Active" },
              { key: "INACTIVE", label: "Closed" },
            ] as const
          ).map((tab) => {
            const active = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200",
                  active
                    ? "bg-navy text-white shadow-xs"
                    : "bg-background-subtle text-foreground-muted hover:bg-slate-200/70 hover:text-navy"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border py-10 text-center">
          <p className="text-sm font-medium text-foreground">No matching listings found</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStatusFilter("ALL");
            }}
            className="mt-2 cursor-pointer text-xs font-semibold text-emerald hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {filtered.map((property, index) => (
              <MyPropertyCard
                key={property.id}
                property={property}
                accessToken={accessToken}
                onDeleted={onDeleted}
                onUpdated={onUpdated}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
