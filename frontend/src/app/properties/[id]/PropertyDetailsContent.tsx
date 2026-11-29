import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Bath,
  BedDouble,
  Building2,
  CheckCircle2,
  MapPin,
  Ruler,
  ShieldCheck,
  Sofa,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { HomeBackground } from "@/components/home/HomeBackground";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar";
import { PropertyPrice } from "@/components/property/PropertyPrice";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyDescription } from "@/components/property/PropertyDescription";
import { PropertyLocationMap } from "@/components/property/PropertyLocationMap";
import { PropertyInquirySection } from "@/components/property/PropertyInquirySection";
import { PropertyShareButton } from "@/components/property/PropertyShareButton";
import { PropertyEmiWidget } from "@/components/property/PropertyEmiWidget";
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
    <div className="relative isolate">
      <HomeBackground />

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
              <BreadcrumbPage className="line-clamp-1 max-w-[220px]">{property.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Reveal>
          <div className="overflow-hidden rounded-[1.75rem] border-[5px] border-white bg-card shadow-[0_18px_48px_-18px_rgba(23,59,101,0.16)] ring-1 ring-border/60">
            <PropertyGallery images={property.images} title={property.title} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <Reveal>
              <div className="rounded-[1.75rem] border-[4px] border-white bg-card/95 p-6 shadow-sm ring-1 ring-border/70 backdrop-blur-md">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald">
                      <ShieldCheck className="size-3.5" />
                      {PROPERTY_TYPE_LABELS[property.propertyType]} · Zero Brokerage
                    </span>
                    <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground sm:text-[30px]">
                      {property.title}
                    </h1>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-foreground">
                    <PropertyShareButton title={property.title} />
                    <SaveButton
                      propertyId={property.id}
                      className="static size-auto gap-2 rounded-xl border border-border/80 bg-card/90 px-3.5 py-2 text-foreground shadow-xs hover:border-emerald/40 hover:bg-emerald/5 [&_svg]:size-4"
                    />
                  </div>
                </div>

                <p className="flex items-center gap-1.5 text-base font-medium text-foreground">
                  <MapPin size={16} className="shrink-0 text-emerald" />
                  <span>
                    {property.locality}, {property.city}
                  </span>
                </p>

                {/* Quick interactive spec strip */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background-subtle px-3 py-1 text-xs font-semibold text-foreground">
                    <BedDouble size={14} className="text-emerald" />
                    {property.bedrooms} Bed{property.bedrooms === 1 ? "" : "s"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background-subtle px-3 py-1 text-xs font-semibold text-foreground">
                    <Bath size={14} className="text-emerald" />
                    {property.bathrooms} Bath{property.bathrooms === 1 ? "" : "s"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background-subtle px-3 py-1 text-xs font-semibold text-foreground">
                    <Ruler size={14} className="text-emerald" />
                    {property.area} sqft
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background-subtle px-3 py-1 text-xs font-semibold text-foreground">
                    <Sofa size={14} className="text-emerald" />
                    {FURNISHING_LABELS[property.furnishingStatus]}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <Avatar size="lg">
                    <AvatarFallback>{property.owner.name.charAt(0).toUpperCase()}</AvatarFallback>
                    <AvatarBadge className="bg-emerald">
                      <CheckCircle2 className="size-full p-0.5 text-white" />
                    </AvatarBadge>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">Listed by {property.owner.name}</p>
                    <p className="text-sm text-foreground-muted">
                      Ownership verified against our records
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-[1.75rem] border-[4px] border-white bg-card/95 p-6 shadow-sm ring-1 ring-border/70 backdrop-blur-md">
                <PropertyDescription description={property.description} />
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-[1.75rem] border-[4px] border-white bg-card/95 p-6 shadow-sm ring-1 ring-border/70 backdrop-blur-md">
                <h2 className="mb-4 text-lg font-semibold text-foreground">Property details</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailRow
                    icon={BedDouble}
                    label={`${property.bedrooms} bedroom${property.bedrooms === 1 ? "" : "s"}`}
                  />
                  <DetailRow
                    icon={Bath}
                    label={`${property.bathrooms} bathroom${property.bathrooms === 1 ? "" : "s"}`}
                  />
                  <DetailRow icon={Ruler} label={`${property.area} sqft built-up area`} />
                  <DetailRow icon={Building2} label={PROPERTY_TYPE_LABELS[property.propertyType]} />
                  <DetailRow icon={Sofa} label={FURNISHING_LABELS[property.furnishingStatus]} />
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-[1.75rem] border-[4px] border-white bg-card/95 p-6 shadow-sm ring-1 ring-border/70 backdrop-blur-md">
                <PropertyLocationMap
                  address={`${property.address}, ${property.locality}, ${property.city}`}
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-[1.75rem] border-[5px] border-white bg-card/95 p-6 shadow-[0_20px_50px_-16px_rgba(23,59,101,0.18)] ring-1 ring-border/70 backdrop-blur-md">
              <PropertyPrice
                price={property.price}
                className="mb-4 block text-2xl font-bold text-foreground sm:text-[28px]"
              />
              <h2 className="mb-3 text-sm font-semibold text-foreground">Contact owner</h2>
              <PropertyInquirySection propertyId={property.id} ownerId={property.owner.id} />
              <PropertyEmiWidget price={Number(property.price)} />
            </div>
          </div>
        </div>

        <SimilarProperties propertyId={property.id} />
      </Container>
    </div>
  );
}

function DetailRow({ icon: Icon, label }: { icon: typeof BedDouble; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background-subtle/70 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald/40 hover:bg-card hover:shadow-sm">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
        <Icon size={18} />
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
    </div>
  );
}
