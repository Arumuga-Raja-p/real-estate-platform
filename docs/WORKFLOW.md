# Application Workflow

A complete map of every path a user can take through the app — from landing, through login, to every main feature. Use this alongside `ARCHITECTURE.md` (which shows the technical request flow behind each step) and `DATABASE.md` (the schema these steps read/write).

## Full user journey

```mermaid
flowchart TD
    Start(["User opens the site"]) --> Home["Home page (/)<br/>Hero search + newest listings"]

    Home --> Browse{"What does the user want?"}
    Browse -->|"Search / filter"| Listing["Properties page (/properties)<br/>filter by city, type, price, bedrooms, sort"]
    Browse -->|"Click a listing"| Detail
    Browse -->|"List their own property"| AuthCheck1
    Browse -->|"Sign up / log in"| Auth

    Listing --> Detail["Property details page<br/>images, price, owner, Similar Properties"]
    Detail --> InquireCheck{"Logged in?"}

    InquireCheck -->|"No"| Auth
    InquireCheck -->|"Yes"| OwnCheck{"Is this their own property?"}
    OwnCheck -->|"Yes"| OwnMsg["Blocked: cannot inquire<br/>on your own listing (400)"]
    OwnCheck -->|"No"| DupeCheck{"Already inquired<br/>on this property?"}
    DupeCheck -->|"Yes"| DupeMsg["Blocked: duplicate<br/>inquiry (409)"]
    DupeCheck -->|"No"| RateCheck{"Rate limit OK?<br/>(10 / 15min / IP)"}
    RateCheck -->|"No"| RateMsg["Blocked: too many<br/>inquiries (429)"]
    RateCheck -->|"Yes"| SendInquiry["Inquiry created<br/>owner notified via dashboard"]

    Auth["Register or Log in<br/>(/register, /login)"] --> AuthResult["Access token (memory)<br/>+ refresh token (HttpOnly cookie)"]
    AuthResult --> Dashboard

    AuthCheck1{"Logged in?"} -->|"No"| Auth
    AuthCheck1 -->|"Yes"| Create

    Create["Create Property form<br/>basic details -> location -> pricing -> features"]
    Create --> Upload["Upload images<br/>(each file -> Cloudinary via backend)"]
    Upload --> Submit["Submit listing<br/>POST /api/properties"]
    Submit --> Dashboard

    Dashboard["Dashboard (/dashboard)"] --> DashChoice{"What next?"}
    DashChoice -->|"Manage own listings"| MyProps["My Properties<br/>edit / delete / view status"]
    DashChoice -->|"Inquiries received<br/>(as an owner)"| Received["Inquiries received<br/>across all their properties"]
    DashChoice -->|"Inquiries sent<br/>(as a buyer)"| Sent["Inquiries I've sent"]
    DashChoice -->|"List a new property"| Create

    MyProps --> EditFlow{"Edit or delete?"}
    EditFlow -->|"Edit"| EditPage["Edit Property page<br/>update fields, add/remove images"]
    EditFlow -->|"Delete"| DeleteConfirm["Property + its images + its<br/>inquiries all deleted (cascade)"]

    EditPage --> OwnerCheck2{"Ownership verified<br/>server-side?"}
    OwnerCheck2 -->|"No - not the owner"| Forbidden["403 Forbidden"]
    OwnerCheck2 -->|"Yes"| SavedEdit["Changes saved"]

    SendInquiry --> Dashboard
    OwnMsg --> Detail
    DupeMsg --> Detail
    RateMsg --> Detail
```

## What each stage actually does

| Stage | Auth required? | Key rule enforced |
|---|---|---|
| Browse / search / view a listing | No | None — fully public |
| Register / Login | — | Password hashed (bcrypt); refresh token hashed + HttpOnly; access token never touches `localStorage` |
| Send an inquiry | Yes | Can't inquire on your own property; one inquiry per buyer per property (DB-enforced); rate-limited per IP |
| Create a property | Yes | Images must be uploaded first (`/api/uploads/image`), then referenced by `{url, publicId}` when creating the listing |
| Edit / delete a property | Yes, **and** must be the owner | Ownership checked server-side on every request — never trusted from the frontend |
| View dashboard | Yes | "My properties" and "inquiries received" are always scoped to `req.user.id` — never another user's data |

## Where this lives in the code

- Every arrow above that crosses from "logged out" to "logged in" is the `authenticate` middleware (`backend/src/middlewares/auth.middleware.ts`).
- Every diamond that says "ownership verified" is `assertOwnership` inside `property.service.ts` / `inquiry.service.ts`.
- The three inquiry-blocking diamonds (own property / duplicate / rate limit) run in that exact order inside `inquiry.service.ts` + the `inquiryLimiter` middleware — self-inquiry and duplicate checks happen before the row is ever written; the rate limiter runs even earlier, in the route chain.
