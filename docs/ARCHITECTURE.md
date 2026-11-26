# Architecture

## System overview

```mermaid
flowchart LR
    subgraph Client["Browser"]
        UI["Next.js App Router UI"]
    end

    subgraph FE["Frontend — Next.js 16 (:3000)"]
        Pages["Pages / Server Components"]
        Services["services/*.ts (typed fetch wrappers)"]
    end

    subgraph BE["Backend — Express (:4000)"]
        Mid["Middleware<br/>(authenticate, validateBody/Query,<br/>rate limiters)"]
        Ctrl["Controllers"]
        Svc["Services<br/>(business logic, ownership checks)"]
        Prisma["Prisma Client (@prisma/adapter-pg)"]
    end

    DB[("Neon PostgreSQL")]
    Cloud[("Cloudinary")]

    UI --> Pages --> Services -->|"HTTPS JSON /api/*"| Mid --> Ctrl --> Svc --> Prisma --> DB
    Svc -->|"signed upload / destroy"| Cloud
```

Layering is strict and one-directional: **route → middleware → controller → service → Prisma**. Controllers never touch Prisma directly, and ownership checks (`assertOwnership`) always live in the service layer so they can't be bypassed by a route that forgets to call them — every mutating property/image/inquiry endpoint routes through the same ownership check function.

## Request flow for a typical mutation (create property)

```mermaid
sequenceDiagram
    participant FE as Frontend
    participant MW as authenticate + validateBody
    participant C as property.controller
    participant S as property.service
    participant DB as Prisma / Neon

    FE->>MW: POST /api/properties + Bearer token + body
    MW->>MW: verify JWT, attach req.user
    MW->>MW: validate body against Zod schema
    alt invalid token or body
        MW-->>FE: 401 / 400
    end
    MW->>C: createPropertyHandler(req)
    C->>S: createProperty(userId, data)
    S->>DB: prisma.property.create({ userId, ...data })
    DB-->>S: created property row
    S-->>C: property
    C-->>FE: 201 { property }
```

## Auth: register / login / refresh / logout

```mermaid
sequenceDiagram
    participant FE as Frontend
    participant API as Express /api/auth
    participant DB as Neon (users, refresh_tokens)

    FE->>API: POST /register {name, email, password}
    API->>API: bcrypt.hash(password)
    API->>DB: create user
    API->>DB: create refresh_token (hashed), sign access JWT
    API-->>FE: 201 { user, accessToken } + Set-Cookie (HttpOnly refresh token)

    Note over FE: accessToken kept in memory only, never localStorage

    FE->>API: POST /refresh (cookie sent automatically)
    API->>DB: look up refresh token by hash, check not revoked/expired
    API->>DB: revoke old token, create a new one (rotation)
    API-->>FE: 200 { accessToken } + Set-Cookie (new refresh token)

    FE->>API: POST /logout (cookie sent automatically)
    API->>DB: revoke refresh token
    API-->>FE: 200 + cookie cleared
```

Key properties: the refresh token is **rotated** on every use (the old one is revoked, not just reused), only a **hash** of it is stored server-side, and it's delivered as an **HttpOnly cookie** — JavaScript on the frontend can never read it, which closes off the most common XSS-to-session-theft path. The access token is short-lived and kept in memory only (React state), never `localStorage`.

## Inquiries: ownership and anti-abuse rules

```mermaid
sequenceDiagram
    participant Buyer
    participant API as Express /api/properties/:id/inquiries
    participant DB as Neon (properties, inquiries)

    Buyer->>API: POST /inquiries { message }
    API->>API: rate limiter (10 / 15min per IP)
    API->>DB: find property by id
    alt property.userId === buyer.id
        API-->>Buyer: 400 "cannot inquire on your own property"
    end
    API->>DB: INSERT inquiry (unique on propertyId+senderId)
    alt duplicate (buyer already inquired on this property)
        DB-->>API: P2002 unique constraint violation
        API-->>Buyer: 409 Conflict
    else
        DB-->>API: created inquiry
        API-->>Buyer: 201 { inquiry }
    end
```

The duplicate-inquiry rule is enforced **twice**: once implicitly by the `@@unique([propertyId, senderId])` database constraint (the real guarantee — holds even under concurrent requests), and once by the Prisma error translation layer that turns the raw `P2002` into a clean `409` instead of leaking a database error to the client. Rate limiting is a separate, orthogonal protection against spam volume rather than exact duplicates — see [`DECISIONS.md`](./DECISIONS.md) for why it's keyed per-IP rather than per-user.

## Rendering strategy (Cache Components / Partial Prerendering)

Property-related pages (`/`, `/properties`, `/properties/[id]`) use Next.js 16's Cache Components: a static shell (header, footer, loading skeleton) is prerendered once at build time and served instantly, while the actual DB-backed content streams in afterward inside a `<Suspense>` boundary. This requires the data-fetching `await` to happen **inside** the Suspense-wrapped child component, not in the parent — awaiting one level up blocks the whole shell instead of streaming around it, which is a real gotcha this project hit and fixed repeatedly across modules.

The one documented limitation of this approach: a nonexistent property's page still returns HTTP `200` (the shared static shell's status is locked in at build time), even though it correctly renders "not found" content and injects a `noindex` robots meta tag. See [`DECISIONS.md`](./DECISIONS.md#partial-prerendering-and-the-404-status-code) for the full trade-off.
