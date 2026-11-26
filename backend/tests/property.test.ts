import request from "supertest";
import { app, registerUser, createProperty, cleanupTestUsers } from "./helpers";

describe("Property CRUD", () => {
  afterAll(cleanupTestUsers);

  it("rejects creating a property without auth", async () => {
    const res = await request(app).post("/api/properties").send({});
    expect(res.status).toBe(401);
  });

  it("rejects a property with a too-short title", async () => {
    const owner = await registerUser();
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${owner.accessToken}`)
      .send({
        title: "Hi",
        description: "A description that is definitely long enough to pass validation",
        city: "Chennai",
        locality: "Adyar",
        address: "1 Test Street",
        price: 5000000,
        propertyType: "APARTMENT",
        bedrooms: 2,
        bathrooms: 2,
        area: 1000,
        furnishingStatus: "UNFURNISHED",
      });
    expect(res.status).toBe(400);
  });

  it("creates a property and makes it publicly readable", async () => {
    const owner = await registerUser();
    const property = await createProperty(owner.accessToken);

    const res = await request(app).get(`/api/properties/${property.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.property.title).toBe(property.title);
    expect(res.body.data.property.owner.id).toBe(owner.id);
  });

  it("returns 404 for a non-existent property id", async () => {
    const res = await request(app).get("/api/properties/does-not-exist");
    expect(res.status).toBe(404);
  });

  it("blocks a non-owner from updating or deleting, but allows the owner", async () => {
    const owner = await registerUser();
    const stranger = await registerUser();
    const property = await createProperty(owner.accessToken);

    const strangerUpdate = await request(app)
      .patch(`/api/properties/${property.id}`)
      .set("Authorization", `Bearer ${stranger.accessToken}`)
      .send({ title: "Hijacked Title Attempt" });
    expect(strangerUpdate.status).toBe(403);

    const strangerDelete = await request(app)
      .delete(`/api/properties/${property.id}`)
      .set("Authorization", `Bearer ${stranger.accessToken}`);
    expect(strangerDelete.status).toBe(403);

    const ownerUpdate = await request(app)
      .patch(`/api/properties/${property.id}`)
      .set("Authorization", `Bearer ${owner.accessToken}`)
      .send({ title: "Legitimately Updated Title" });
    expect(ownerUpdate.status).toBe(200);
    expect(ownerUpdate.body.data.property.title).toBe("Legitimately Updated Title");

    const ownerDelete = await request(app)
      .delete(`/api/properties/${property.id}`)
      .set("Authorization", `Bearer ${owner.accessToken}`);
    expect(ownerDelete.status).toBe(200);

    const afterDelete = await request(app).get(`/api/properties/${property.id}`);
    expect(afterDelete.status).toBe(404);
  });

  it("enforces ownership on adding and removing images too", async () => {
    const owner = await registerUser();
    const stranger = await registerUser();
    const property = await createProperty(owner.accessToken);

    const strangerAddImage = await request(app)
      .post(`/api/properties/${property.id}/images`)
      .set("Authorization", `Bearer ${stranger.accessToken}`)
      .send({ url: "https://example.com/fake.jpg", publicId: "fake-id" });
    expect(strangerAddImage.status).toBe(403);

    const ownerAddImage = await request(app)
      .post(`/api/properties/${property.id}/images`)
      .set("Authorization", `Bearer ${owner.accessToken}`)
      .send({ url: "https://example.com/real.jpg", publicId: "real-id-not-on-cloudinary" });
    expect(ownerAddImage.status).toBe(201);
    const imageId = ownerAddImage.body.data.image.id;

    const strangerRemoveImage = await request(app)
      .delete(`/api/properties/${property.id}/images/${imageId}`)
      .set("Authorization", `Bearer ${stranger.accessToken}`);
    expect(strangerRemoveImage.status).toBe(403);
  });

  it("only lists ACTIVE properties on the public listing endpoint", async () => {
    const owner = await registerUser();
    const property = await createProperty(owner.accessToken, { title: "Soon To Be Sold Property" });

    await request(app)
      .patch(`/api/properties/${property.id}`)
      .set("Authorization", `Bearer ${owner.accessToken}`)
      .send({ status: "SOLD" });

    const res = await request(app).get("/api/properties").query({ search: "Soon To Be Sold Property" });
    expect(res.status).toBe(200);
    expect(res.body.data.items.find((p: { id: string }) => p.id === property.id)).toBeUndefined();

    // But the owner can still see it on their own dashboard listing
    const mineRes = await request(app).get("/api/properties/mine").set("Authorization", `Bearer ${owner.accessToken}`);
    expect(mineRes.body.data.properties.find((p: { id: string }) => p.id === property.id)).toBeDefined();
  });

  it("returns similar properties, excluding the property itself", async () => {
    const owner = await registerUser();
    const main = await createProperty(owner.accessToken, {
      title: "Similar Test Main",
      city: "Chennai",
      propertyType: "APARTMENT",
      price: 6000000,
    });
    const close = await createProperty(owner.accessToken, {
      title: "Similar Test Close Match",
      city: "Chennai",
      propertyType: "APARTMENT",
      price: 6200000,
    });

    const res = await request(app).get(`/api/properties/${main.id}/similar`);
    expect(res.status).toBe(200);
    const ids = res.body.data.properties.map((p: { id: string }) => p.id);
    expect(ids).not.toContain(main.id);
    expect(ids).toContain(close.id);
  });
});
