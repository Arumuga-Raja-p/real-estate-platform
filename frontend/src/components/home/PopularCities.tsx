import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { CITY_IMAGES } from "@/lib/images";

// Listing counts are illustrative marketing copy on the home page, same as
// the hero's trust stats - not fetched from the API. The actual per-city
// count would need a GROUP BY endpoint the backend doesn't expose yet.
const CITIES = [
  { name: "Bangalore", count: "12,400+" },
  { name: "Mumbai", count: "9,800+" },
  { name: "Chennai", count: "7,200+" },
  { name: "Delhi", count: "6,500+" },
  { name: "Hyderabad", count: "5,900+" },
  { name: "Pune", count: "4,300+" },
];

export function PopularCities() {
  return (
    <Reveal>
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Popular cities</h2>
          <p className="mt-1 text-sm text-foreground-muted">Explore listings in India&apos;s top real estate markets.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {CITIES.map((city) => (
            <Link
              key={city.name}
              href={`/properties?city=${encodeURIComponent(city.name)}`}
              className="group relative flex h-40 flex-col justify-end overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-lg"
            >
              <Image
                src={CITY_IMAGES[city.name]}
                alt=""
                fill
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent transition-colors group-hover:from-navy/95" />
              <div className="relative z-10 p-4 text-white transition-transform duration-300 group-hover:-translate-y-1">
                <p className="text-lg font-semibold">{city.name}</p>
                <p className="text-sm text-white/80">{city.count} properties</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
