"use client";

import { MyPropertyCard } from "@/components/dashboard/MyPropertyCard";
import { EmptyDashboardState } from "@/components/dashboard/EmptyDashboardState";
import { useCreatePropertyModal } from "@/components/property/CreatePropertyModal";
import type { Property } from "@/types/property";

export function MyProperties({
  properties,
  accessToken,
  onDeleted,
}: {
  properties: Property[];
  accessToken: string;
  onDeleted: (id: string) => void;
}) {
  const { openModal } = useCreatePropertyModal();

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
    <div className="flex flex-col gap-3">
      {properties.map((property) => (
        <MyPropertyCard
          key={property.id}
          property={property}
          accessToken={accessToken}
          onDeleted={onDeleted}
        />
      ))}
    </div>
  );
}
