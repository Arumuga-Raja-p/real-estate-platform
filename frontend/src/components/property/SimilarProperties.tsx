import { PropertyGrid } from "@/components/property/PropertyGrid";
import { getSimilarProperties } from "@/services/propertyService";

export async function SimilarProperties({ propertyId }: { propertyId: string }) {
  const { properties } = await getSimilarProperties(propertyId);

  if (properties.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="mb-4 text-lg font-semibold text-foreground">Similar properties</h2>
      <PropertyGrid properties={properties} />
    </div>
  );
}
