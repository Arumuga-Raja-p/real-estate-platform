# API

Full interactive documentation is generated from JSDoc comments co-located with each route (via `swagger-jsdoc`, so it can't silently drift from the actual code the way a hand-maintained spec file can) and served live:

- **Swagger UI**: `http://localhost:4000/api-docs`
- **Raw OpenAPI 3.0 JSON** (importable into Postman/Insomnia): `http://localhost:4000/api-docs.json`

This document is a quick-reference summary, not a replacement for the live spec.

## Endpoint summary

| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/api/auth/register` | — | Rate-limited; sets HttpOnly refresh cookie |
| POST | `/api/auth/login` | — | Same generic error for wrong password and unknown email (no enumeration oracle) |
| POST | `/api/auth/refresh` | cookie | Rotates the refresh token |
| POST | `/api/auth/logout` | cookie | Revokes the refresh token |
| GET | `/api/auth/me` | Bearer | Current user |
| GET | `/api/properties` | — | Search/filter/sort/paginate active listings |
| POST | `/api/properties` | Bearer | Create a listing |
| GET | `/api/properties/mine` | Bearer | Owner's own listings, any status |
| GET | `/api/properties/:id` | — | Public listing detail |
| PATCH / DELETE | `/api/properties/:id` | Bearer (owner) | 403 for non-owners |
| GET | `/api/properties/:id/similar` | — | Two-tier recommendation match |
| POST | `/api/properties/:id/images` | Bearer (owner) | Attach an already-uploaded image |
| DELETE | `/api/properties/:id/images/:imageId` | Bearer (owner) | Also deletes the Cloudinary asset |
| POST | `/api/uploads/image` | Bearer | Multipart upload to Cloudinary, returns `{url, publicId}` |
| POST | `/api/properties/:id/inquiries` | Bearer | Rate-limited (10/15min/IP); blocks self-inquiry and duplicates |
| GET | `/api/properties/:id/inquiries` | Bearer (owner) | Inquiries on one property |
| GET | `/api/inquiries/mine` | Bearer | Inquiries the caller sent |
| GET | `/api/inquiries/received` | Bearer | Inquiries received across the caller's whole portfolio |

## Testing

Backend: 30 Jest + Supertest integration tests (`backend/tests/`) run against the real Express app and real configured database — no mocks. Run with:

```bash
cd backend && pnpm test
```

- `auth.test.ts` — registration, duplicate-email handling, login, the wrong-password/unknown-email same-error-message property, `/me` auth gating, full refresh-rotation + logout flow.
- `property.test.ts` — validation, ownership enforcement on every mutating endpoint, status filtering, similar-properties matching.
- `search.test.ts` — city/type/price/bedroom filters, free-text search, sorting, pagination, invalid-filter 400s.
- `inquiry.test.ts` — self-inquiry block, duplicate 409, ownership-scoped viewing, cross-property aggregation, rate limiting actually tripping at 429.

Every test user's email carries a `@jest-test.local` suffix; each test file's `afterAll` deletes exactly those rows (cascade-deleting their properties/images/inquiries), and a `globalTeardown` safety net sweeps any stragglers if a run crashed mid-file. Both have been verified empty after full runs — the suite leaves no residue in the shared dev database.
