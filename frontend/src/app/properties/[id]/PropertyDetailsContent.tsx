import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Ruler, Building2, MapPin, Share2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { PropertyStatusBadge } from "@/components/property/PropertyStatusBadge";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyInquirySection } from "@/components/property/PropertyInquirySection";
import { SaveButton } from "@/components/property/SaveButton";
import { SimilarProperties } from "@/components/property/SimilarProperties";
import { Reveal } from "@/components/motion/Reveal";
import { PROPERTY_TYPE_LABELS, FURNISHING_OPTIONS } from "@/constants/property";
import { getProperty } from "@/services/propertyService";
import { ApiError } from "@/lib/apiClient";

const FURNISHING_LABELS = Object.fromEntries(FURNISHING_OPTIONS.map((o) => [o.value, o.label]));

export async function PropertyDetailsContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let property;
  try {
    ({ property } = await getProperty(id));
  } catch (err) {
    if (err instanceof ApiError && err.statusCode === 404) {
      notFound();
    }
    throw err;
  }

  return (
    <Container className="flex flex-col gap-6 py-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/">Home</Link>} />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/properties">Properties</Link>} />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="line-clamp-1 max-w-[200px]">{property.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <Reveal>
            <PropertyGallery images={property.images} title={property.title} />
          </Reveal>

          <div>
            <div className="mb-2 flex items-start justify-between gap-4">
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{property.title}</h1>
              <div className="flex shrink-0 items-center gap-2">
                <PropertyStatusBadge status={property.status} />
                <SaveButton propertyId={property.id} className="static bg-background-subtle shadow-none" />
                <button
                  type="button"
                  title="Share"
                  aria-label="Share this property"
                  className="flex size-9 items-center justify-center rounded-full bg-background-subtle text-navy hover:bg-border"
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>
            <p className="flex items-center gap-1 text-foreground-muted">
              <MapPin size={16} />
              {property.locality}, {property.city} — {property.address}
            </p>
            <PropertyPrice price={property.price} className="mt-4 block text-3xl font-bold text-navy" />
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-4">
            <Stat icon={BedDouble} label="Bedrooms" value={property.bedrooms} />
            <Stat icon={Bath} label="Bathrooms" value={property.bathrooms} />
            <Stat icon={Ruler} label="Area" value={`${property.area} sqft`} />
            <Stat icon={Building2} label="Type" value={PROPERTY_TYPE_LABELS[property.propertyType]} />
          </div>

          <div>
            <h2 className="mb-2 text-lg font-semibold text-foreground">Description</h2>
            <p className="whitespace-pre-line text-foreground-muted">{property.description}</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="mb-1 text-sm font-semibold text-foreground">Furnishing</h2>
            <p className="text-sm text-foreground-muted">{FURNISHING_LABELS[property.furnishingStatus]}</p>
            <h2 className="mt-4 mb-1 text-sm font-semibold text-foreground">Listed by</h2>
            <p className="text-sm text-foreground-muted">{property.owner.name}</p>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-3 text-sm font-semibold text-foreground">Contact owner</h2>
            <PropertyInquirySection propertyId={property.id} ownerId={property.owner.id} />
          </div>
        </div>
      </div>

      <SimilarProperties propertyId={property.id} />
    </Container>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof BedDouble;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs text-foreground-muted">{label}</p>
        <p className="font-semibold text-foreground">{value}</p>
      </div>
    </div>
  );
}
