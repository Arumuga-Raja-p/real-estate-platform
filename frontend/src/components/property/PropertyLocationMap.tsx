import { Home } from "lucide-react";

// A stylized, non-interactive location graphic (no maps provider is wired up)
// - same honest approach as the rest of the site: a real address as text,
// with a decorative map illustration rather than a fake interactive map.
export function PropertyLocationMap({ address }: { address: string }) {
  return (
    <div>
      <h2 className="mb-2 text-lg font-semibold text-foreground">Where it&apos;s located</h2>
      <p className="mb-4 text-foreground-muted">{address}</p>

      <div className="relative h-64 w-full overflow-hidden rounded-2xl sm:h-80">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect x="0" y="0" width="1200" height="400" fill="#eef2f6" />
          <polygon points="0,0 540,0 380,400 0,400" fill="#cfe0ee" />
          <defs>
            <pattern id="property-map-grid" width="80" height="66" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 66" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="1200" height="400" fill="url(#property-map-grid)" />
          <ellipse cx="480" cy="160" rx="55" ry="50" fill="#dbe8d1" />
          <ellipse cx="880" cy="245" rx="70" ry="65" fill="#dbe8d1" />
        </svg>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="flex size-12 items-center justify-center rounded-full bg-navy text-white shadow-lg">
            <Home size={22} />
          </span>
        </div>
      </div>
    </div>
  );
}
