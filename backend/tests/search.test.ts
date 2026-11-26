import request from "supertest";
import { app, registerUser, createProperty, cleanupTestUsers } from "./helpers";

describe("Search, filtering, sorting, pagination", () => {
  // Shared fixture data, deliberately distinguishable by a unique title
  // prefix so assertions can't accidentally match pre-existing real data in
  // the dev DB this suite runs against.
  const PREFIX = `SearchTest-${Date.now()}`;
  let cheapApartmentId: string;
  let expensiveVillaId: string;

  beforeAll(async () => {
    const owner = await registerUser();

    const cheap = await createProperty(owner.accessToken, {
      title: `${PREFIX} Cheap Apartment`,
      city: "Chennai",
      propertyType: "APARTMENT",
      price: 3000000,
      bedrooms: 1,
    });
    cheapApartmentId = cheap.id;

    const expensive = await createProperty(owner.accessToken, {
      title: `${PREFIX} Expensive Villa`,
      city: "Bangalore",
      propertyType: "VILLA",
      price: 20000000,
      bedrooms: 4,
    });
    expensiveVillaId = expensive.id;
  });

  afterAll(cleanupTestUsers);

  it("filters by city", async () => {
    const res = await request(app).get("/api/properties").query({ city: "Chennai", search: PREFIX });
    const ids = res.body.data.items.map((p: { id: string }) => p.id);
    expect(ids).toContain(cheapApartmentId);
    expect(ids).not.toContain(expensiveVillaId);
  });

  it("filters by propertyType", async () => {
    const res = await request(app).get("/api/properties").query({ propertyType: "VILLA", search: PREFIX });
    const ids = res.body.data.items.map((p: { id: string }) => p.id);
    expect(ids).toContain(expensiveVillaId);
    expect(ids).not.toContain(cheapApartmentId);
  });

  it("filters by price range", async () => {
    const res = await request(app)
      .get("/api/properties")
      .query({ minPrice: 10000000, maxPrice: 25000000, search: PREFIX });
    const ids = res.body.data.items.map((p: { id: string }) => p.id);
    expect(ids).toContain(expensiveVillaId);
    expect(ids).not.toContain(cheapApartmentId);
  });

  it("filters by minBedrooms", async () => {
    const res = await request(app).get("/api/properties").query({ minBedrooms: 3, search: PREFIX });
    const ids = res.body.data.items.map((p: { id: string }) => p.id);
    expect(ids).toContain(expensiveVillaId);
    expect(ids).not.toContain(cheapApartmentId);
  });

  it("matches free-text search on title", async () => {
    const res = await request(app).get("/api/properties").query({ search: `${PREFIX} Cheap` });
    const ids = res.body.data.items.map((p: { id: string }) => p.id);
    expect(ids).toContain(cheapApartmentId);
    expect(ids).not.toContain(expensiveVillaId);
  });

  it("sorts by price ascending and descending", async () => {
    const asc = await request(app).get("/api/properties").query({ search: PREFIX, sort: "price_asc" });
    const ascIds = asc.body.data.items.map((p: { id: string }) => p.id);
    expect(ascIds.indexOf(cheapApartmentId)).toBeLessThan(ascIds.indexOf(expensiveVillaId));

    const desc = await request(app).get("/api/properties").query({ search: PREFIX, sort: "price_desc" });
    const descIds = desc.body.data.items.map((p: { id: string }) => p.id);
    expect(descIds.indexOf(expensiveVillaId)).toBeLessThan(descIds.indexOf(cheapApartmentId));
  });

  it("paginates with pageSize and reports total correctly", async () => {
    const res = await request(app).get("/api/properties").query({ search: PREFIX, pageSize: 1, page: 1 });
    expect(res.body.data.items).toHaveLength(1);
    expect(res.body.data.total).toBeGreaterThanOrEqual(2);
    expect(res.body.data.page).toBe(1);
    expect(res.body.data.pageSize).toBe(1);
  });

  it("rejects an invalid propertyType with 400", async () => {
    const res = await request(app).get("/api/properties").query({ propertyType: "NOT_A_REAL_TYPE" });
    expect(res.status).toBe(400);
  });

  it("rejects a non-numeric minPrice with 400", async () => {
    const res = await request(app).get("/api/properties").query({ minPrice: "abc" });
    expect(res.status).toBe(400);
  });
});
