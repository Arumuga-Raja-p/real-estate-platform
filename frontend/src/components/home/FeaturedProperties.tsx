import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { Reveal } from "@/components/motion/Reveal";
import { listProperties } from "@/services/propertyService";

export async function FeaturedProperties() {
  const { items } = await listProperties({ sort: "newest", pageSize: 6 });

  return (
    <Reveal>
      <div className="flex flex-col gap-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Newest listings</h2>
            <p className="mt-1 text-sm text-foreground-muted">
              Fresh properties, straight from the owner — no brokerage.
            </p>
          </div>
          <Link
            href="/properties"
            className="group hidden items-center gap-1 text-sm font-semibold text-emerald hover:text-emerald-hover sm:flex"
          >
            View all
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <PropertyGrid properties={items} />
      </div>
    </Reveal>
  );
}
