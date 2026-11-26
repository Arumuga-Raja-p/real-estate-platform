import request from "supertest";
import { app, registerUser, createProperty, cleanupTestUsers } from "./helpers";

describe("Inquiries", () => {
  afterAll(cleanupTestUsers);

  it("blocks sending an inquiry without auth", async () => {
    const owner = await registerUser();
    const property = await createProperty(owner.accessToken);

    const res = await request(app)
      .post(`/api/properties/${property.id}/inquiries`)
      .send({ message: "Is this still available for rent?" });
    expect(res.status).toBe(401);
  });

  it("rejects a message shorter than 10 characters", async () => {
    const owner = await registerUser();
    const buyer = await registerUser();
    const property = await createProperty(owner.accessToken);

    const res = await request(app)
      .post(`/api/properties/${property.id}/inquiries`)
      .set("Authorization", `Bearer ${buyer.accessToken}`)
      .send({ message: "short" });
    expect(res.status).toBe(400);
  });

  it("blocks an owner from inquiring on their own property", async () => {
    const owner = await registerUser();
    const property = await createProperty(owner.accessToken);

    const res = await request(app)
      .post(`/api/properties/${property.id}/inquiries`)
      .set("Authorization", `Bearer ${owner.accessToken}`)
      .send({ message: "Can I buy my own house from myself?" });
    expect(res.status).toBe(400);
  });

  it("creates an inquiry, blocks a second one from the same sender, and lets only the owner view it", async () => {
    const owner = await registerUser();
    const buyer = await registerUser();
    const stranger = await registerUser();
    const property = await createProperty(owner.accessToken);

    const first = await request(app)
      .post(`/api/properties/${property.id}/inquiries`)
      .set("Authorization", `Bearer ${buyer.accessToken}`)
      .send({ message: "Is this property still available for viewing?" });
    expect(first.status).toBe(201);
    expect(first.body.data.inquiry.message).toContain("still available");

    const duplicate = await request(app)
      .post(`/api/properties/${property.id}/inquiries`)
      .set("Authorization", `Bearer ${buyer.accessToken}`)
      .send({ message: "Sending a second inquiry to the same property" });
    expect(duplicate.status).toBe(409);

    const ownerView = await request(app)
      .get(`/api/properties/${property.id}/inquiries`)
      .set("Authorization", `Bearer ${owner.accessToken}`);
    expect(ownerView.status).toBe(200);
    expect(ownerView.body.data.inquiries).toHaveLength(1);
    expect(ownerView.body.data.inquiries[0].sender.id).toBe(buyer.id);

    const strangerView = await request(app)
      .get(`/api/properties/${property.id}/inquiries`)
      .set("Authorization", `Bearer ${stranger.accessToken}`);
    expect(strangerView.status).toBe(403);
  });

  it("aggregates inquiries received across the owner's whole portfolio, and lists what the buyer sent", async () => {
    const owner = await registerUser();
    const buyer = await registerUser();
    const propertyA = await createProperty(owner.accessToken, { title: "Portfolio Property A" });
    const propertyB = await createProperty(owner.accessToken, { title: "Portfolio Property B" });

    await request(app)
      .post(`/api/properties/${propertyA.id}/inquiries`)
      .set("Authorization", `Bearer ${buyer.accessToken}`)
      .send({ message: "Interested in property A, please call back" });
    await request(app)
      .post(`/api/properties/${propertyB.id}/inquiries`)
      .set("Authorization", `Bearer ${buyer.accessToken}`)
      .send({ message: "Interested in property B, please call back" });

    const received = await request(app).get("/api/inquiries/received").set("Authorization", `Bearer ${owner.accessToken}`);
    expect(received.status).toBe(200);
    const receivedPropertyIds = received.body.data.inquiries.map((i: { propertyId: string }) => i.propertyId);
    expect(receivedPropertyIds).toEqual(expect.arrayContaining([propertyA.id, propertyB.id]));

    const sent = await request(app).get("/api/inquiries/mine").set("Authorization", `Bearer ${buyer.accessToken}`);
    expect(sent.status).toBe(200);
    expect(sent.body.data.inquiries.length).toBeGreaterThanOrEqual(2);
  });

  // Runs last in this file: it deliberately exhausts the 10-per-15-minutes
  // limiter for this test file's own Express app instance. Jest isolates
  // the module registry per test file, so rateLimit()'s MemoryStore here
  // is fresh and doesn't leak into or get polluted by the other inquiry
  // tests above, as long as this stays the final test.
  it("rate-limits inquiry creation after 10 requests from the same IP", async () => {
    const owner = await registerUser();
    const buyer = await registerUser();

    // 4 inquiry POSTs already happened above in this file (1 + 1 dup attempt
    // + 2 for the portfolio test) - send enough more to reach and exceed 10.
    let lastStatus = 0;
    for (let i = 0; i < 8; i += 1) {
      const property = await createProperty(owner.accessToken, { title: `Rate Limit Property ${i}` });
      const res = await request(app)
        .post(`/api/properties/${property.id}/inquiries`)
        .set("Authorization", `Bearer ${buyer.accessToken}`)
        .send({ message: `Rate limit probe message number ${i}` });
      lastStatus = res.status;
    }
    expect(lastStatus).toBe(429);
  });
});
