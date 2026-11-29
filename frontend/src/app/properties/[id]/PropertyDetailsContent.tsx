import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Ruler, Building2, Sofa, CheckCircle2, Share2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Avatar, AvatarFallback, AvatarBadge } from "@/components/ui/avatar";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyDescription } from "@/components/property/PropertyDescription";
import { PropertyLocationMap } from "@/components/property/PropertyLocationMap";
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

      <Reveal>
        <PropertyGallery images={property.images} title={property.title} />
      </Reveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <div>
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <h1 className="text-2xl font-semibold text-foreground sm:text-[28px]">{property.title}</h1>
              <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-foreground">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 underline hover:bg-background-subtle"
                >
                  <Share2 size={16} />
                  Share
                </button>
                <SaveButton
                  propertyId={property.id}
                  className="static size-auto gap-2 rounded-lg bg-transparent px-3 py-2 text-foreground shadow-none hover:bg-background-subtle [&_svg]:size-4"
                />
              </div>
            </div>

            <p className="text-[17px] text-foreground">
              {PROPERTY_TYPE_LABELS[property.propertyType]} in {property.locality}, {property.city}
            </p>
            <p className="mt-1 text-foreground-muted">
              {property.bedrooms} bedroom{property.bedrooms === 1 ? "" : "s"} · {property.bathrooms} bathroom
              {property.bathrooms === 1 ? "" : "s"} · {property.area} sqft
            </p>

            <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
              <Avatar size="lg">
                <AvatarFallback>{property.owner.name.charAt(0).toUpperCase()}</AvatarFallback>
                <AvatarBadge className="bg-emerald">
                  <CheckCircle2 className="size-full p-0.5 text-white" />
                </AvatarBadge>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">Listed by {property.owner.name}</p>
                <p className="text-sm text-foreground-muted">Ownership verified against our records</p>
              </div>
            </div>
          </div>

          <PropertyDescription description={property.description} />

          <div>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Property details</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DetailRow icon={BedDouble} label={`${property.bedrooms} bedroom${property.bedrooms === 1 ? "" : "s"}`} />
              <DetailRow icon={Bath} label={`${property.bathrooms} bathroom${property.bathrooms === 1 ? "" : "s"}`} />
              <DetailRow icon={Ruler} label={`${property.area} sqft built-up area`} />
              <DetailRow icon={Building2} label={PROPERTY_TYPE_LABELS[property.propertyType]} />
              <DetailRow icon={Sofa} label={FURNISHING_LABELS[property.furnishingStatus]} />
            </div>
          </div>

          <PropertyLocationMap address={`${property.address}, ${property.locality}, ${property.city}`} />
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-[0_6px_16px_rgba(23,43,77,0.08)]">
            <PropertyPrice price={property.price} className="mb-4 block text-2xl font-semibold text-foreground" />
            <h2 className="mb-3 text-sm font-semibold text-foreground">Contact owner</h2>
            <PropertyInquirySection propertyId={property.id} ownerId={property.owner.id} />
          </div>
        </div>
      </div>

      <SimilarProperties propertyId={property.id} />
    </Container>
  );
}

function DetailRow({ icon: Icon, label }: { icon: typeof BedDouble; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
        <Icon size={18} />
      </div>
      <p className="text-foreground">{label}</p>
    </div>
  );
}
