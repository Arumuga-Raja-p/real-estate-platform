# Database

Neon PostgreSQL (serverless Postgres), accessed through Prisma 7 via `@prisma/adapter-pg`.

## Entity-relationship diagram

```mermaid
erDiagram
    USER ||--o{ PROPERTY : owns
    USER ||--o{ INQUIRY : sends
    USER ||--o{ REFRESH_TOKEN : has
    PROPERTY ||--o{ PROPERTY_IMAGE : has
    PROPERTY ||--o{ INQUIRY : receives

    USER {
        string id PK "cuid"
        string email UK
        string passwordHash
        string name
        string phone "nullable"
        datetime createdAt
        datetime updatedAt
    }
    PROPERTY {
        string id PK "cuid"
        string userId FK
        string title
        string description
        string city
        string locality
        string address
        decimal price "Decimal(12,2)"
        enum propertyType "APARTMENT | VILLA | INDEPENDENT_HOUSE | PLOT | COMMERCIAL"
        int bedrooms
        int bathrooms
        int area
        enum furnishingStatus "UNFURNISHED | SEMI_FURNISHED | FULLY_FURNISHED"
        enum status "ACTIVE | SOLD | RENTED | INACTIVE"
        datetime createdAt
        datetime updatedAt
    }
    PROPERTY_IMAGE {
        string id PK "cuid"
        string propertyId FK
        string url
        string publicId "Cloudinary public ID, used to delete the asset"
        int order
        datetime createdAt
    }
    INQUIRY {
        string id PK "cuid"
        string propertyId FK
        string senderId FK
        string message
        datetime createdAt
    }
    REFRESH_TOKEN {
        string id PK "cuid"
        string userId FK
        string tokenHash "only a hash is ever stored"
        boolean revoked
        datetime expiresAt
        datetime createdAt
    }
```

All foreign keys cascade on delete (`onDelete: Cascade`) — deleting a user removes their properties, images, inquiries, and refresh tokens in one operation; deleting a property removes its images and inquiries. This is what makes test/seed cleanup throughout the project a single `user.deleteMany()` call rather than a manual multi-table teardown.

## Connection strategy: pooled vs. direct

Two separate connection strings, both pointing at the same Neon project:

- **`DATABASE_URL`** — the **pooled** endpoint (via Neon's built-in PgBouncer). Used by the running Express app for all normal query traffic. Serverless/many-short-lived-connection workloads exhaust Postgres's limited direct connection slots quickly; the pooler multiplexes many logical app connections over a smaller number of real Postgres connections.
- **`DIRECT_URL`** — the **non-pooled** endpoint. Used only by `prisma migrate dev` / `prisma migrate deploy`, since schema migrations (which take advisory locks and run DDL) need a direct connection — PgBouncer in transaction-pooling mode can interfere with session-level operations migrations rely on.

`schema.prisma`'s `datasource db` block wires these up as `url = env("DATABASE_URL")` and `directUrl = env("DIRECT_URL")`.

## Indexes and why each one exists

| Index | Backs |
|---|---|
| `Property(userId)` | "My properties" dashboard queries, and the ownership check implicit in every mutating property endpoint |
| `Property(city, propertyType, price)` (composite) | The main search/filter query — city is the most selective common filter, propertyType narrows further, price supports range queries on the same index |
| `Property(createdAt)` | Default "newest first" sort, and the paginated listing query's `ORDER BY` |
| `Inquiry(propertyId, senderId)` (unique) | Blocks duplicate inquiries from the same sender to the same property **at the database level** — the application-level check is a convenience for a clean error message, not the actual guarantee |
| `Inquiry(propertyId)`, `Inquiry(senderId)` | "Inquiries received on this property" and "inquiries I've sent" queries respectively |
| `RefreshToken(userId)` | Revoking/looking up a user's refresh tokens on login/logout |

## Scale validation: `EXPLAIN ANALYZE` at 50,000 rows

Module 14 seeded 50,000 property rows via a single batched `INSERT ... SELECT generate_series(...)` (1.3 seconds, vs. an estimated 10+ minutes for 50,000 individual Prisma `.create()` calls), ran the real query plans below, then deleted all seeded data.

| Query | Plan | Time |
|---|---|---|
| Unfiltered listing, newest first | `Index Scan Backward` on the `createdAt` index | 0.05ms |
| Filtered: city + propertyType + price range | `Bitmap Index Scan` on the composite index | 0.37ms |
| Filtered by city, sorted by price | Composite index for the filter; in-memory top-N heapsort for the price sort | 4.98ms |
| Deep pagination (page 2000, `OFFSET 23988`) | Still index-backed, but has to walk and discard 24,000 rows first | 19.1ms |
| Free-text search, common substring (`"#42"`) | Looked fast, but only because the term happened to match hundreds of rows early in a backward scan | 0.84ms |
| Free-text search, **rare term** (true worst case) | **`Seq Scan`** — discards all 50,008 rows (`Rows Removed by Filter: 50008`) | 35.8ms |

### What this confirms

- The 3 indexes defined in `schema.prisma` are doing real work: every query that filters or sorts on an indexed column used that index, not a sequential scan.
- Deep `OFFSET` pagination degrades **linearly with depth**, independent of any indexing on the filter — page 2000 cost ~400x page 1, because Postgres still has to scan and discard every row before the offset point even though only 12 are returned.

### What this exposes (known, deferred — see `DECISIONS.md`)

- **Free-text search has no dedicated index.** `title`/`city`/`locality` `ILIKE '%term%'` can't use a B-tree index at all (the leading wildcard rules out prefix-based index usage), so a rare search term forces a full sequential scan. At 50k rows this is ~36ms — fine. It scales linearly, so 500k rows ≈ 360ms, 5M rows ≈ several seconds. The real fix is a `pg_trgm` GIN index (or moving search to Postgres full-text search / an external engine like Algolia or Elasticsearch) — out of scope for this assignment, but the concrete numbers above are exactly what would justify prioritizing that work in a real production backlog.
- **Deep OFFSET pagination** should eventually move to cursor-based pagination (`WHERE createdAt < $lastSeenCursor`), which stays O(page size) regardless of how deep a user pages — most real users never page past the first few pages, so this wasn't prioritized for the assignment's scope.
