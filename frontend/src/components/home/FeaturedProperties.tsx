import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { listProperties } from "@/services/propertyService";

export async function FeaturedProperties() {
  const { items } = await listProperties({ sort: "newest", pageSize: 6 });

  return (
    <Reveal>
      <div className="flex flex-col gap-8 sm:gap-10">
        <div className="relative flex flex-col items-center gap-3">
          <SectionHeading
            title="Newest listings"
            description="Fresh properties, straight from the owner — no brokerage."
            align="center"
          />
          <Link
            href="/properties"
            className="group inline-flex items-center gap-1 text-sm font-semibold text-emerald hover:text-emerald-hover sm:absolute sm:bottom-0 sm:right-0"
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
