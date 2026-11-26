import Link from "next/link";
import { BedDouble, Bath, Ruler, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { PropertyStatusBadge } from "@/components/property/PropertyStatusBadge";
import { PROPERTY_TYPE_LABELS } from "@/constants/property";
import type { Property } from "@/types/property";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/properties/${property.id}`}>
      <Card className="flex h-full flex-col overflow-hidden p-0">
        <div className="flex h-40 items-center justify-center bg-background-subtle text-sm text-foreground-muted">
          {property.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element -- real <Image> wiring lands with Cloudinary in Module 6
            <img
              src={property.images[0].url}
              alt={property.title}
              className="h-full w-full object-cover"
            />
          ) : (
            "No image yet"
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-base font-semibold text-foreground">
              {property.title}
            </h3>
            <PropertyStatusBadge status={property.status} />
          </div>

          <p className="flex items-center gap-1 text-sm text-foreground-muted">
            <MapPin size={14} />
            {property.locality}, {property.city}
          </p>

          <PropertyPrice price={property.price} className="text-lg font-bold text-primary" />

          <div className="mt-auto flex items-center gap-4 pt-2 text-sm text-foreground-muted">
            <span className="flex items-center gap-1">
              <BedDouble size={16} /> {property.bedrooms}
            </span>
            <span className="flex items-center gap-1">
              <Bath size={16} /> {property.bathrooms}
            </span>
            <span className="flex items-center gap-1">
              <Ruler size={16} /> {property.area} sqft
            </span>
            <span className="ml-auto text-xs">{PROPERTY_TYPE_LABELS[property.propertyType]}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
