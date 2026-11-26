# Real Estate Listing Platform

A full-stack real estate listing platform (inspired by 99acres / NoBroker), built as a technical interview assignment. Every module was built incrementally, verified against the real database/Cloudinary/API (not mocked), and documented as it went — see [`docs/`](./docs) for the deeper write-ups referenced throughout this README.

## Status

All 15 planned modules are complete and verified: scaffolding, design system, database, auth, property CRUD, image upload, search/filter/pagination, similar properties, inquiries, dashboard, SEO, API docs, automated testing, scale validation, and this final docs/deployment-prep pass.

## Tech Stack

- **Frontend**: Next.js 16 (App Router, Cache Components / Partial Prerendering) + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express 5 + TypeScript
- **Database**: Neon PostgreSQL (serverless, pooled + direct connections) + Prisma 7 ORM
- **Images**: Cloudinary (signed server-side uploads)
- **Auth**: JWT access tokens + rotating, hashed refresh tokens in HttpOnly cookies
- **API docs**: Swagger / OpenAPI 3.0 at `/api-docs`
- **Testing**: Jest + Supertest (backend integration tests against a real DB)

## Architecture

```mermaid
flowchart LR
    subgraph Client["Browser"]
        UI["Next.js App Router UI<br/>(Server + Client Components)"]
    end

    subgraph FE["Frontend — Next.js 16 (:3000)"]
        Pages["Pages / Server Components<br/>(SSR + Partial Prerendering)"]
        Services["services/*.ts<br/>(typed fetch wrappers)"]
    end

    subgraph BE["Backend — Express (:4000)"]
        Routes["Routes + Middleware<br/>(auth, validation, rate limiting)"]
        Controllers["Controllers"]
        ServicesBE["Services<br/>(business logic, ownership checks)"]
        Prisma["Prisma Client<br/>(@prisma/adapter-pg)"]
    end

    DB[("Neon PostgreSQL<br/>pooled + direct connections")]
    Cloud[("Cloudinary<br/>image storage + CDN")]

    UI --> Pages
    Pages --> Services
    Services -->|"HTTPS / JSON<br/>/api/*"| Routes
    Routes --> Controllers --> ServicesBE --> Prisma --> DB
    ServicesBE -->|"signed upload / delete"| Cloud
    Pages -.->|"generateMetadata, sitemap.ts<br/>(server-side, no secrets)"| Services
```

The frontend never talks to the database or holds Cloudinary secrets — every mutation and every image upload goes through the Express API, which owns all credentials server-side.

## Database Schema

```mermaid
erDiagram
    USER ||--o{ PROPERTY : owns
    USER ||--o{ INQUIRY : sends
    USER ||--o{ REFRESH_TOKEN : has
    PROPERTY ||--o{ PROPERTY_IMAGE : has
    PROPERTY ||--o{ INQUIRY : receives

    USER {
        string id PK
        string email UK
        string passwordHash
        string name
        string phone
    }
    PROPERTY {
        string id PK
        string userId FK
        string title
        string city
        decimal price
        enum propertyType
        enum furnishingStatus
        enum status
        datetime createdAt
    }
    PROPERTY_IMAGE {
        string id PK
        string propertyId FK
        string url
        string publicId
        int order
    }
    INQUIRY {
        string id PK
        string propertyId FK
        string senderId FK
        string message
        datetime createdAt
    }
    REFRESH_TOKEN {
        string id PK
        string userId FK
        string tokenHash
        boolean revoked
        datetime expiresAt
    }
```

Indexes: `Property(userId)`, `Property(city, propertyType, price)` (composite, backs the main search/filter query), `Property(createdAt)` (backs default sort + pagination), `Inquiry(propertyId, senderId)` unique (blocks duplicate inquiries at the DB level, not just in application code). Full rationale and `EXPLAIN ANALYZE` results against a 50,000-row dataset are in [`docs/DATABASE.md`](./docs/DATABASE.md).

## Monorepo Structure

```
real-estate-platform/
├── frontend/   # Next.js app (pnpm workspace package "frontend")
│   └── src/{app,components,hooks,services,types,lib,constants}/
├── backend/    # Express API (pnpm workspace package "backend")
│   └── src/{config,controllers,services,routes,middlewares,validators,utils}/
│   └── prisma/{schema.prisma,migrations}/
│   └── tests/  # Jest + Supertest integration tests
├── docs/       # Architecture, database, API, deployment, decisions
└── README.md
```

Managed as a **pnpm workspace** (`pnpm-workspace.yaml`) — `frontend` and `backend` are independent packages with their own `package.json`, but share one `pnpm-lock.yaml` and can be run from the root.

## Running the Project

### Prerequisites

- Node.js 18+ and [pnpm](https://pnpm.io/)
- A [Neon](https://neon.tech) PostgreSQL project (free tier is enough)
- A [Cloudinary](https://cloudinary.com) account (free tier is enough)

### 1. Install dependencies (once, from the repo root)

```bash
pnpm install
```

### 2. Configure environment variables

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Fill in the real values (Neon connection strings, JWT secrets, Cloudinary credentials) — see the [Environment Variables](#environment-variables) table below for what each one does. **Never commit `.env` or `.env.local`** — both are already in `.gitignore`.

### 3. Set up the database (first time only)

```bash
cd backend
pnpm prisma:generate   # generate the Prisma Client
pnpm prisma:migrate    # apply migrations to your Neon database
```

### 4. Run the backend

```bash
# from the repo root
pnpm dev:backend
# or: cd backend && pnpm dev
```

Starts the Express API on **http://localhost:4000**. Health check: `GET /api/health` and `GET /api/health/db`. Interactive API docs: **http://localhost:4000/api-docs**.

### 5. Run the frontend

In a second terminal:

```bash
# from the repo root
pnpm dev:frontend
# or: cd frontend && pnpm dev
```

Starts the Next.js app on **http://localhost:3000**. Both servers need to be running at the same time for the app to work — the frontend calls the backend over HTTP using `NEXT_PUBLIC_API_URL`.

### 6. Run the backend test suite

```bash
cd backend
pnpm test
```

Runs 30 Jest + Supertest integration tests against your real configured database (auth, ownership enforcement, search/filter correctness, inquiry rules, rate limiting). Test data is tagged (`@jest-test.local` emails) and cleaned up automatically after each run — see [`docs/API.md`](./docs/API.md#testing) for details.

### Production builds

```bash
cd backend  && pnpm build && pnpm start   # compiles TS -> dist/, then runs node dist/server.js
cd frontend && pnpm build && pnpm start   # next build, then next start
```

## Environment Variables

### `backend/.env`

| Variable | Purpose |
|---|---|
| `NODE_ENV` | `development` / `test` / `production` |
| `PORT` | Port the Express API listens on (default `4000`) |
| `FRONTEND_URL` | Used for CORS — must match where the frontend is actually served from |
| `DATABASE_URL` | Neon **pooled** connection string (via PgBouncer) — used by the running app for normal query traffic |
| `DIRECT_URL` | Neon **direct** connection string — used by Prisma Migrate, since migrations need a non-pooled connection |
| `JWT_ACCESS_SECRET` | Signs short-lived access tokens |
| `JWT_REFRESH_SECRET` | Signs refresh tokens (separate secret from access, so compromising one doesn't compromise the other) |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Server-side Cloudinary credentials for signed image uploads/deletes |

### `frontend/.env.local`

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL the frontend calls the Express API at (e.g. `http://localhost:4000`) |
| `NEXT_PUBLIC_SITE_URL` | This app's own public URL — used for `metadataBase`, canonical URLs, and `sitemap.xml`/`robots.txt` |

Both `NEXT_PUBLIC_*` vars are **baked into the client bundle at build time** and visible to anyone — this is exactly why no secret (JWT secret, Cloudinary API secret, DB connection string) ever gets a `NEXT_PUBLIC_` prefix or lives in the frontend at all.

See [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) for the full environment-hardening audit and a pre-deploy checklist.

## API Documentation

Interactive Swagger UI (once the backend is running): **http://localhost:4000/api-docs**
Raw OpenAPI 3.0 spec (importable into Postman/Insomnia): **http://localhost:4000/api-docs.json**

All 15 endpoints across Auth, Properties, Uploads, and Inquiries are documented with real request/response schemas — see [`docs/API.md`](./docs/API.md) for an endpoint summary table and the auth/inquiry sequence diagrams.

## Feature Checklist

- [x] Monorepo scaffolding (pnpm workspaces, Next.js + Express + TS)
- [x] Design system (Tailwind theme tokens, Manrope font, `ui/` primitives)
- [x] Database schema + Neon/Prisma setup (pooled + direct connections)
- [x] Authentication (JWT access + rotating hashed refresh tokens, bcrypt, auth middleware)
- [x] Property CRUD with server-side ownership enforcement
- [x] Image upload (Cloudinary, signed server-side, 5MB/JPEG-PNG-WebP limits)
- [x] Search, filtering, sorting, and pagination (indexed)
- [x] Similar-properties recommendation (two-tier matching)
- [x] Inquiries/leads (duplicate + self-inquiry blocking, rate limiting, ownership-scoped viewing)
- [x] Owner dashboard (cross-property inquiry aggregation)
- [x] SEO (Open Graph/Twitter metadata, canonical URLs, `robots.ts`, `sitemap.ts`)
- [x] API documentation (Swagger/OpenAPI, `/api-docs`)
- [x] Automated testing (30 Jest + Supertest integration tests against a real DB)
- [x] Scale validation (50,000-row seed + `EXPLAIN ANALYZE` index verification)
- [x] Docs, env hardening, deployment prep (this document + `docs/`)

## Further Reading

- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — system diagram, request flow, auth + inquiry sequence diagrams, Cache Components/streaming notes
- [`docs/DATABASE.md`](./docs/DATABASE.md) — full ERD, index rationale, `EXPLAIN ANALYZE` results at 50k rows
- [`docs/API.md`](./docs/API.md) — endpoint summary table, testing strategy
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) — environment-hardening audit, deployment checklist (Vercel/Render/Neon/Cloudinary)
- [`docs/DECISIONS.md`](./docs/DECISIONS.md) — known trade-offs and limitations, written up honestly for interview discussion

## License

Private technical assignment project.
