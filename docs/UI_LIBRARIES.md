# UI & Animation Libraries

Every borrowed component is restyled to our design tokens (white base, navy primary, emerald secondary/CTA, gold accent) and re-exported from our own `src/components/` folders. This doc tracks what came from where.

## shadcn/ui

Initialized with `npx shadcn@latest init` (Tailwind v4 detected automatically). Registry components live at `frontend/src/components/ui/*.tsx` (lowercase, matching the CLI's own naming) — never edited to add business logic, only restyled via `className`/variant overrides at the call site.

| Component | Source | Used in |
|---|---|---|
| `button.tsx` | `shadcn add button` | `AuthNav`, and every CTA from Phase 2 onward |
| `navigation-menu.tsx` | `shadcn add navigation-menu` | Reserved for Phase 2 (desktop nav dropdowns, e.g. property-type mega menu) |
| `sheet.tsx` | `shadcn add sheet` | `MobileNavbar` (mobile drawer), `PropertyFilters` (mobile bottom-sheet filter panel, Phase 4) |
| `dropdown-menu.tsx` | `shadcn add dropdown-menu` | `AuthNav` (logged-in account menu) |
| `avatar.tsx` | `shadcn add avatar` | `AuthNav` (user initials) |
| `separator.tsx` | `shadcn add separator` | Reserved |
| `input.tsx`, `label.tsx` | `shadcn add input label` | `FormField`/`PasswordInput` (Phase 3), `RequestVisitModal` (Phase 5) |
| `dialog.tsx` | `shadcn add dialog` | `PropertyGallery` lightbox, `RequestVisitModal` (Phase 5) |
| `breadcrumb.tsx` | `shadcn add breadcrumb` | Property detail page (Phase 5) |

**Note on the underlying primitive library**: this shadcn registry version is built on `@base-ui/react`, not Radix — components use base-ui's `render` prop convention instead of Radix's `asChild`. Call sites here use `buttonVariants({...})` on a plain `<Link>` instead of `<Button asChild>` for link-styled buttons, since `asChild` doesn't exist on this Button.

## Legacy hand-rolled primitives (pre-existing, kept during migration)

The original plain `components/ui/{Button,Card,Input,Select,Textarea,EmptyState}.tsx` primitives were moved to `components/ui/legacy/` during Phase 1 to avoid a filename collision with shadcn's lowercase component names on Windows' case-insensitive filesystem (`Button.tsx` and `button.tsx` are the same file there). They're still imported by `auth/`, `forms/`, `dashboard/`, `search/`, `home/`, and `property/` components that haven't been restyled yet — each gets migrated to shadcn equivalents as its page's phase is built (Phases 2–6).

## Framer Motion

`framer-motion` — the full animation system (`src/lib/motion.ts` shared variants/easing, `src/components/motion/{Reveal,StaggerGroup,CountUp,AnimatedText,Typewriter}.tsx` reusable wrappers). All wrappers check `useReducedMotion()` and render a static fallback when it's set.

## TanStack Query

`@tanstack/react-query` — installed and provided via `src/components/providers/QueryProvider.tsx`, wrapped once in the root layout. **Scoped usage only**: server-rendered pages (home, listings, property detail) keep using the existing `services/*.ts` fetch calls directly inside Server Components — they never call `useQuery`. React Query is reserved for genuinely client-side-only data needs: location autocomplete and dashboard mutations (Phase 6). See `docs/ARCHITECTURE.md` for the split rationale.

## Three.js — tried, then removed

`@react-three/fiber` + `@react-three/drei` + `three` were installed in Phase 7 and wired into the hero as a floating-shapes overlay (`src/components/three/HeroScene.tsx` + `HeroCanvas.tsx`, dynamically imported, disabled under `prefers-reduced-motion`/`<1024px`). After seeing it rendered, the user asked for it removed — the translucent geometric shapes read as visual clutter over the photo rather than a signature element. Both files and the three packages were removed; the hero's crossfading photo backdrop (viewport-gated via `useInView`, paused when scrolled out of view) stands on its own as the hero's motion element instead.

## React Bits / 21st.dev / Magic UI / Aceternity UI / Origin UI / Animata

Not installed as packages. The brief's motion/visual effects from these registries (scroll reveals, stagger grids, count-up numbers, animated text, typewriter, bento-style benefit grids, gradient CTA banners) were hand-built as Framer Motion primitives in `src/components/motion/*` and page-level Tailwind compositions instead of pulling in the registries directly — same visual outcome, no added dependency-compatibility risk against React 19/Next 16/Tailwind v4.

## Known gaps vs. the backend (built as real UI, not fake endpoints)

- **"Request a visit"** (Phase 5): no dedicated visit-scheduling endpoint exists. Implemented as a real `POST /api/properties/:id/inquiries` call with the date/time slot composed into the inquiry message — still subject to the real rate-limit/duplicate/self-inquiry rules. Documented in `docs/DECISIONS.md`.
- **Wishlist/save** (Phase 2 or 4): no backend persistence exists. Implemented as a real `localStorage`-backed "saved on this device" feature (`src/hooks/useSavedProperties.ts`), clearly labeled as device-local — never a dead button.

## Animated Bento Features (user-supplied component)

`src/components/ui/animated-bento-features.tsx` — a 5-card animated bento grid (connected-listings carousel, live-demand gauge, one-click "List property" action, property-type stack, sync-flow diagram), pasted in from a user-supplied snippet and adapted: swapped its local `cn` helper for the project's own (`@/lib/utils`, the `cn` package), replaced the default logo SVG with a `lucide-react` `Home` icon, and rewrote every card's copy from the original portfolio/investing framing to real-estate content (listings, buyer inquiries, visit requests, property types, owner sync) — no fabricated metrics, same honesty rule as the rest of the site. Accent color set to `--emerald` to match the brand. Wrapped by `src/components/home/PlatformFeatures.tsx` (strips the component's own section padding since it sits inside the home page's shared `Container`) and placed between "How it works" and "Why choose us" on the home page.

## "Skewed Carousel" (Popular Cities) — hand-built, not the React Bits Pro registry component

The user asked for React Bits Pro's "Skewed Carousel" for the home page's Popular Cities section. That component installs via `npx shadcn@latest add @reactbits-starter/skewed-carousel-tw`, which requires a paid `REACTBITS_LICENSE_KEY` configured in `components.json` — this project has no such key, and getting one is a purchase decision for the user, not something to fabricate or sign up for automatically. The user chose (via an in-session prompt) to have the same visual effect hand-built instead.

`src/components/home/PopularCities.tsx` now renders a coverflow-style carousel: the active city card sits centered and flat, with the others translated, scaled down, faded, and rotated based on their distance from center — tilting as the carousel slides, same idea as the Pro component. Each card still carries the city photo with the name and listing count overlaid (unchanged content/behavior from the original grid). Desktop gets prev/next arrow buttons; mobile gets tap-to-select dots. Respects `prefers-reduced-motion` (skips the transform animation entirely).

## "Why choose us" icons — CC0 3D renders, recolored and background-removed

The user initially pasted an Iconscout preview image for this section's icons; that was declined since the watermark on an Iconscout preview is a licensing gate (unpaid use would be unlicensed use of their asset), not something to strip. Instead, four icons (rupee, tick, clock, shield) were sourced from [3dicons.co](https://3dicons.co), a CC0-licensed 3D icon library (no attribution required, free for commercial use).

Processing: each icon was downloaded as a WebP render, then recolored to the site palette with `sharp`'s `.tint()` (gold for rupee, emerald for shield/clock, navy for tick) and had its white background (and soft drop-shadow) converted to transparency via a raw-pixel alpha threshold, then exported as PNG to `public/icons/3d/`. `sharp` was added as a regular dependency — it's also the library Next.js uses for production image optimization, so this isn't a one-off dev dependency. `WhyChooseUs.tsx` renders these via `next/image` with a CSS `drop-shadow` for grounding, replacing the earlier flat `lucide-react` icons, laid out in an asymmetric 3-column bento grid (wide/square/square/wide) instead of four equal cards.

## Session UI & Interactive Enhancements

- **Interactive Blueprint Canvas (`src/components/home/HomeBackground.tsx`)**: Fixed architectural blueprint grid with a cursor-illuminated radial spotlight (`useMotionValue` + `useSpring`) and scroll-linked ambient brand orbs (`navy`, `emerald`, `gold`), reused across `/`, `/login`, `/register`, `/properties`, `/properties/[id]`, and `404`.
- **Hero WebGL2 Particles & 3D Showcase (`src/components/home/HomeHero.tsx`, `src/components/ui/particles.tsx`)**: Interactive `<Particles />` WebGL2 layer from React Bits with luminous emerald/gold/white colors, paired with a 3D mouse-parallax property showcase, Day/Twilight toggle, and interactive hotspot pins.
- **Center-Out 3D Category Tiles (`src/components/home/CategoryTiles.tsx`)**: Snappy center-out fan animation on load with 3D pointer-tilt and specular sheen on hover, preserving `<LiquidMetalBorder />`.
- **Morphing Infinity Loader (`src/components/ui/morphing-infinity.tsx`, `src/components/ui/page-loader.tsx`)**: SVG path morphing between circle and infinity loop, wired into `app/loading.tsx`, `properties/loading.tsx`, `properties/[id]/loading.tsx`, `dashboard/page.tsx`, and auth submission/redirects.
- **Sliding 3D Auth (`src/components/auth/SlidingAuthExperience.tsx`, `sliding-auth.css`)**: Full-viewport sliding circular-sweep Sign-in / Sign-up experience (hidden navbar/footer via `<Suspense>`-wrapped `MainLayout.tsx`) with rotating conic-gradient focus borders, tactile 3D buttons, and brand-colored social icon tooltips.
- **Interactive Property Detail & 404 (`PropertyShareButton.tsx`, `PropertyEmiWidget.tsx`, `NotFoundScene.tsx`)**: Clipboard/Web Share button, collapsible EMI & 0%-brokerage savings calculator, and an interactive 3D mouse-parallax `404` page.
