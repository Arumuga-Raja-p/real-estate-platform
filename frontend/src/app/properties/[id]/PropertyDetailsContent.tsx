import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PropertyStatusBadge } from "@/components/property/PropertyStatusBadge";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { PropertyInquirySection } from "@/components/property/PropertyInquirySection";
import { SimilarProperties } from "@/components/property/SimilarProperties";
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
    <Container className="max-w-4xl py-12">
      <div className="mb-4 flex items-start justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">{property.title}</h1>
        <PropertyStatusBadge status={property.status} />
      </div>

      <p className="mb-6 text-foreground-muted">
        {property.locality}, {property.city} — {property.address}
      </p>

      <div className="mb-8 flex h-72 items-center justify-center rounded bg-background-subtle text-sm text-foreground-muted">
        {property.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element -- previewing a remote Cloudinary URL
          <img
            src={property.images[0].url}
            alt={property.title}
            className="h-full w-full rounded object-cover"
          />
        ) : (
          "No images uploaded yet"
        )}
      </div>

      <PropertyPrice price={property.price} className="mb-6 block text-3xl font-bold text-primary" />

      <div className="mb-8 grid grid-cols-2 gap-4 rounded border border-border p-4 sm:grid-cols-4">
        <Stat label="Bedrooms" value={property.bedrooms} />
        <Stat label="Bathrooms" value={property.bathrooms} />
        <Stat label="Area" value={`${property.area} sqft`} />
        <Stat label="Type" value={PROPERTY_TYPE_LABELS[property.propertyType]} />
      </div>

      <div className="mb-8">
        <h2 className="mb-2 text-lg font-semibold text-foreground">Description</h2>
        <p className="whitespace-pre-line text-foreground-muted">{property.description}</p>
      </div>

      <div className="mb-8 rounded border border-border p-4">
        <h2 className="mb-1 text-sm font-semibold text-foreground">Furnishing</h2>
        <p className="text-sm text-foreground-muted">
          {FURNISHING_LABELS[property.furnishingStatus]}
        </p>
        <h2 className="mt-3 mb-1 text-sm font-semibold text-foreground">Listed by</h2>
        <p className="text-sm text-foreground-muted">{property.owner.name}</p>
      </div>

      <div className="mb-8 rounded border border-border p-4">
        <h2 className="mb-3 text-sm font-semibold text-foreground">Contact owner</h2>
        <PropertyInquirySection propertyId={property.id} ownerId={property.owner.id} />
      </div>

      <SimilarProperties propertyId={property.id} />
    </Container>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="text-xs text-foreground-muted">{label}</p>
      <p className="font-semibold text-foreground">{value}</p>
    </div>
  );
}
