import { PropertyCard } from "@/components/property/PropertyCard";
import { EmptyState } from "@/components/ui/legacy/EmptyState";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import type { Property } from "@/types/property";

export function PropertyGrid({ properties }: { properties: Property[] }) {
  if (properties.length === 0) {
    return (
      <EmptyState
        title="No properties found"
        description="Check back later or adjust your search once filters are available."
      />
    );
  }

  return (
    <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </StaggerGroup>
  );
}
