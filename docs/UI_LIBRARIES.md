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
