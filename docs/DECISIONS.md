# Known Trade-offs and Decisions

Written up honestly so they can be defended in an interview rather than discovered and treated as surprises. Each one was found through real verification (curl, `EXPLAIN ANALYZE`, inspecting actual HTTP responses), not assumed.

## Partial Prerendering and the 404 status code

**What**: hitting a nonexistent property page (`/properties/<bad-id>`) renders correct "This page could not be found" content and a `noindex` robots meta tag, but the HTTP response status is `200`, not `404`.

**Why**: Next.js 16's Partial Prerendering builds one shared static shell for the entire `/properties/[id]` route pattern at `next build` time, with its status locked at `200`. Every request — for a real id or a fake one — gets that same prebuilt shell instantly, then the per-request content (including any `notFound()` call) streams in afterward over the already-committed response. Confirmed by inspecting the raw RSC payload: `x-nextjs-prerender: 1` appears identically for both a found and a not-found request.

**Fix applied**: moved the existence check into `generateMetadata` (which does run per-request, before the shell's `<head>` metadata is finalized), so `notFound()` fired there correctly injects the `noindex` directive — the signal crawlers actually act on to avoid indexing the page. This was the only piece of the problem that's actually fixable without giving up PPR for the route.

**Fix not applied**: forcing the route fully dynamic (removing the Suspense/PPR shell) would make the status code genuinely `404`, but would revert the fast-TTFB streaming optimization for *every* property page view, found or not — a real speed-vs-correctness trade-off, not a free fix. Discussed explicitly with the project owner; decision was to keep the fast shell and accept `200` + correct `noindex`.

## Free-text search has no dedicated index

**What**: `search` query param matches `title`/`city`/`locality` via `ILIKE '%term%'`. At 50,000 rows, a term that matches almost nothing forces a full sequential scan (`Seq Scan`, `Rows Removed by Filter: 50008`, ~36ms).

**Why**: a standard B-tree index (what Prisma's `@@index` creates) can only serve prefix matches or range scans. A leading wildcard (`%term%`) can't use that index's sort order at all.

**Not fixed**: the real fix is a `pg_trgm` GIN index (trigram matching, still inside Postgres) or moving search to a dedicated engine (Postgres full-text search, Elasticsearch, Algolia). Deferred as out-of-scope for this assignment's size, but the exact cost (linear scaling, ~36ms at 50k rows → seconds at millions) is documented in `DATABASE.md` so the trade-off is quantified, not hand-waved.

## OFFSET-based pagination degrades with depth

**What**: `EXPLAIN ANALYZE` on page 2000 (`OFFSET 23988`) took ~400x longer than page 1, even though both return the same 12 rows.

**Why**: Postgres has to walk and discard every row before the offset point — the cost is proportional to how deep a user pages, not to filter selectivity or table size directly.

**Not fixed**: cursor-based pagination (`WHERE createdAt < $lastSeenCursor`) would keep this O(page size) at any depth. Deferred because almost no real user pages past the first few screens of results — the cost only shows up in a worst-case synthetic test, not realistic usage.

## Refresh tokens are rotated and hashed, never stored or sent in plaintext

**What**: every `/api/auth/refresh` call revokes the old refresh token and issues a new one; only a hash of the token is stored in the database; the token itself only ever travels as an HttpOnly cookie, never in a JSON body or `localStorage`.

**Why**: if a refresh token is ever stolen (XSS, log leakage, DB read), rotation means a stolen token is only useful until its next legitimate use — after that, both the attacker's and the real user's copies are invalidated simultaneously, which is itself a detectable signal ("my session just died for no reason") rather than silent, indefinite impersonation. Hashing means a DB read (backup leak, SQL injection, insider access) doesn't hand over directly reusable tokens.

## Rate limiting is per-IP, not per-user

**What**: both the auth rate limiter and the inquiry rate limiter key on the requester's IP address (`express-rate-limit`'s default), not on the authenticated user.

**Why this surfaced**: discovered empirically during Module 9 manual testing — a rate-limit test tripped earlier than expected because it counted prior requests from other test accounts on the same dev machine.

**Why it's still the right default**: per-user keying is trivially bypassed by registering a new account (free, instant); per-IP keying at least makes bulk abuse cost something (IP rotation). The real-world caveat — a shared office/NAT IP hits the limit faster because it's counting everyone behind that IP — is a known, accepted limitation of IP-based rate limiting generally, not a bug specific to this implementation.

## Duplicate-inquiry prevention is enforced at the database level, not just in application code

**What**: `Inquiry` has `@@unique([propertyId, senderId])`. The service layer catches the resulting `P2002` Prisma error and translates it into a clean `409 Conflict` rather than a raw database error.

**Why this matters**: an application-level "check if one exists, then create" (two separate queries) has a race condition — two near-simultaneous requests can both pass the check before either commits. The database constraint is the actual guarantee; the service-layer translation only exists to produce a better error message, not to provide the correctness itself.

## "Request a visit" has no dedicated scheduling endpoint — it's a tagged inquiry

**What**: the property detail page's "Request a visit" button opens a modal collecting a date, a time slot, and an optional note, then sends it through the existing `POST /api/properties/:id/inquiries` endpoint with the date/slot composed into the inquiry `message` text. There is no `Visit`/`Appointment` model or route anywhere in the backend (confirmed by grepping routes, controllers, services, and the Prisma schema).

**Why**: the brief for the frontend rebuild asked for a visit-scheduling feature, but building a fake endpoint or a UI control with no real effect would violate the project's standing rule against dead/stub controls. Reusing the inquiry endpoint keeps the feature real and testable end-to-end (the owner receives an actual inquiry row they can read in their dashboard), at the cost of inheriting the inquiry rules that don't quite fit a visit request: the 10-per-15-minutes rate limit, the one-inquiry-per-property-per-sender unique constraint (so a user can't also send a normal inquiry and a visit request for the same property — the second attempt gets the same `409` as a duplicate inquiry), and no structured date/time field for the owner to filter or sort on, since it's just text inside `message`.

**Not fixed**: a real implementation would add a `PropertyVisit` model (date, time slot, status, relations to property/requester) and dedicated routes. Deferred as out of scope for this assignment's size; this decision exists so the trade-off is explicit rather than silently hidden behind a button that looks like it has its own backend.
