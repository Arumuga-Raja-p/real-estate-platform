import Link from "next/link";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { listProperties } from "@/services/propertyService";

export async function FeaturedProperties() {
  const { items } = await listProperties({ sort: "newest", pageSize: 3 });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Newest listings</h2>
        <Link href="/properties" className="text-sm text-primary hover:underline">
          View all
        </Link>
      </div>
      <PropertyGrid properties={items} />
    </div>
  );
}
