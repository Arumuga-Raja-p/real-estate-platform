# Deployment Prep

This document is a **checklist and environment-hardening audit**, not a deployment log — no actual deployment has been performed. Nothing here should be acted on without explicit approval, since it covers things like real secrets and DNS/CORS configuration for a live environment.

## Environment variable audit

| File | Committed? | Contains secrets? | Status |
|---|---|---|---|
| `backend/.env` | No (`.gitignore`) | Yes — DB URLs, JWT secrets, Cloudinary secret | ✅ Never committed |
| `backend/.env.example` | Yes | No — every value is a placeholder (`replace_with_...`, `USER:PASSWORD@HOST`) | ✅ Safe to commit, kept in sync with `.env`'s key set |
| `frontend/.env.local` | No (`.gitignore`) | No secrets at all — just two public URLs | ✅ Never committed (consistent practice, even though nothing in it is sensitive) |
| `frontend/.env.example` | Yes | No | ✅ Safe to commit |

Verified both `.env.example` files list **exactly** the same keys as their real counterparts (no env var silently undocumented, no stale placeholder for a var that no longer exists).

**Frontend secret-exposure check**: confirmed no backend secret (JWT secrets, Cloudinary API secret, raw DB connection strings) is ever referenced with a `NEXT_PUBLIC_` prefix or imported into any file under `frontend/src`. Only `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SITE_URL` exist on the frontend, and both are meant to be public (they're just URLs, baked into the client bundle at build time, visible to anyone via dev tools).

## Pre-deploy checklist

### Secrets & config
- [ ] Generate **new, production-grade** `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` (long, random — not the dev values). Rotating these invalidates every existing session, so do it before first deploy, not after.
- [ ] Use Cloudinary production API credentials (separate from any dev/test Cloudinary account if one was used).
- [ ] Set `NODE_ENV=production` on the backend.
- [ ] Set `FRONTEND_URL` to the real deployed frontend origin (CORS will reject everything else).
- [ ] Set `NEXT_PUBLIC_API_URL` / `NEXT_PUBLIC_SITE_URL` to the real deployed URLs — these are baked in at **build** time, so a post-deploy env change requires a rebuild, not just a restart.

### Database (Neon)
- [ ] Confirm the production Neon branch/project is separate from whatever branch was used for development and the Module 14 scale test (that seeded/deleted data should never touch a production branch).
- [ ] Run `prisma migrate deploy` (not `migrate dev`) against `DIRECT_URL` to apply migrations without generating new migration files.
- [ ] Confirm `DATABASE_URL` points at the **pooled** endpoint for the running app, and `DIRECT_URL` at the **direct** endpoint for migrations only.

### Cookies & CORS
- [ ] Refresh-token cookie must be `Secure` (HTTPS-only) and `SameSite` set appropriately once frontend and backend are on different domains — verify the cookie config currently used for local HTTP dev gets the production flags.
- [ ] CORS `origin` should be the exact production frontend URL, not a wildcard.

### Rate limiting
- [ ] `express-rate-limit`'s default in-memory store is **per-process** — on a multi-instance/serverless backend deployment, each instance has its own counter, so the effective limit becomes (configured limit) × (instance count). If deploying behind multiple backend instances, this needs a shared store (e.g. Redis-backed) to actually enforce the intended global limit. Not an issue for a single-instance deployment.

### Images
- [ ] Confirm the Cloudinary upload folder (`real-estate-platform/properties`) is appropriate for production, or namespaced per-environment if dev/staging/prod share one Cloudinary account.

### Post-deploy smoke test
- [ ] Register a real test account, create a property with an image, search for it, send an inquiry, view it on the dashboard, delete the test property — the same manual verification pattern used throughout every module, now against the live deployment.
- [ ] Verify `/api-docs`, `/robots.txt`, and `/sitemap.xml` all resolve correctly against the production domain (their content depends on `NEXT_PUBLIC_SITE_URL`/`PORT` env values being correct).

## Suggested hosting (not provisioned)

- **Frontend**: Vercel (native Next.js support, including Partial Prerendering/Cache Components).
- **Backend**: Render or Railway (simple Node/Express deployment with env var management).
- **Database**: Neon (already the dev database — create a separate production branch/project rather than reusing the dev one).
- **Images**: Cloudinary (already in use).

None of these have been provisioned or deployed to as part of this assignment.
