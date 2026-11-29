import Link from "next/link";
import Image from "next/image";
import { BedDouble, Bath, Ruler, MapPin } from "lucide-react";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { PropertyStatusBadge } from "@/components/property/PropertyStatusBadge";
import { SaveButton } from "@/components/property/SaveButton";
import { PROPERTY_TYPE_LABELS } from "@/constants/property";
import type { Property } from "@/types/property";

export function PropertyCard({ property }: { property: Property }) {
  const image = property.images[0];

  return (
    <Link
      href={`/properties/${property.id}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
    >
      <div className="relative h-48 overflow-hidden bg-background-subtle">
        {image ? (
          <Image
            src={image.url}
            alt={property.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-foreground-muted">
            No image yet
          </div>
        )}
        <div className="absolute left-3 top-3 rounded bg-white/95 shadow-sm backdrop-blur-sm">
          <PropertyStatusBadge status={property.status} />
        </div>
        <div className="absolute right-3 top-3">
          <SaveButton propertyId={property.id} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-foreground transition-colors group-hover:text-emerald">
          {property.title}
        </h3>

        <p className="flex items-center gap-1 text-sm text-foreground-muted">
          <MapPin size={14} />
          {property.locality}, {property.city}
        </p>

        <PropertyPrice price={property.price} className="text-lg font-bold text-navy" />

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
    </Link>
  );
}
