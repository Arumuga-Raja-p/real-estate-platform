import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { CATEGORY_IMAGES } from "@/lib/images";

const CATEGORIES: { label: string; href: string; image: string }[] = [
  { label: "Apartments", href: "/properties?propertyType=APARTMENT", image: CATEGORY_IMAGES.APARTMENT },
  { label: "Villas", href: "/properties?propertyType=VILLA", image: CATEGORY_IMAGES.VILLA },
  {
    label: "Independent Houses",
    href: "/properties?propertyType=INDEPENDENT_HOUSE",
    image: CATEGORY_IMAGES.INDEPENDENT_HOUSE,
  },
  { label: "Plots", href: "/properties?propertyType=PLOT", image: CATEGORY_IMAGES.PLOT },
  { label: "Commercial", href: "/properties?propertyType=COMMERCIAL", image: CATEGORY_IMAGES.COMMERCIAL },
];

export function CategoryTiles() {
  return (
    <Reveal>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {CATEGORIES.map((category) => (
          <Link
            key={category.label}
            href={category.href}
            className="group relative flex h-32 flex-col justify-end overflow-hidden rounded-2xl border border-border shadow-sm transition-shadow hover:shadow-md sm:h-36"
          >
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent transition-colors group-hover:from-navy/90" />
            <span className="relative z-10 px-3 pb-3 text-sm font-semibold text-white">
              {category.label}
            </span>
          </Link>
        ))}
      </div>
    </Reveal>
  );
}
