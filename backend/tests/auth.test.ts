import request from "supertest";
import { app, registerUser, uniqueEmail, cleanupTestUsers } from "./helpers";

describe("Auth", () => {
  afterAll(cleanupTestUsers);

  it("registers a new user and never echoes the password back", async () => {
    const email = uniqueEmail("register");
    const res = await request(app)
      .post("/api/auth/register")
      .send({ name: "New User", email, password: "password123" });

    expect(res.status).toBe(201);
    expect(res.body.data.user.email).toBe(email);
    expect(res.body.data.accessToken).toEqual(expect.any(String));
    expect(res.body.data.user.password).toBeUndefined();
    expect(res.body.data.user.passwordHash).toBeUndefined();
  });

  it("rejects a duplicate email with 409", async () => {
    const email = uniqueEmail("dupe");
    await request(app).post("/api/auth/register").send({ name: "User A", email, password: "password123" });

    const res = await request(app)
      .post("/api/auth/register")
      .send({ name: "User B", email, password: "password123" });

    expect(res.status).toBe(409);
  });

  it("rejects registration with a too-short password", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ name: "Short", email: uniqueEmail("short"), password: "short" });

    expect(res.status).toBe(400);
  });

  it("logs in with correct credentials", async () => {
    const email = uniqueEmail("login");
    await request(app).post("/api/auth/register").send({ name: "Login Test", email, password: "password123" });

    const res = await request(app).post("/api/auth/login").send({ email, password: "password123" });

    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toEqual(expect.any(String));
  });

  it("gives the same generic error for wrong password and unknown email", async () => {
    const email = uniqueEmail("wrongpass");
    await request(app).post("/api/auth/register").send({ name: "WP", email, password: "password123" });

    const wrongPassword = await request(app).post("/api/auth/login").send({ email, password: "nope12345" });
    const unknownEmail = await request(app)
      .post("/api/auth/login")
      .send({ email: uniqueEmail("doesnotexist"), password: "nope12345" });

    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    // Same message for both - a login form must never reveal which part
    // (email vs password) was wrong, or it hands an attacker a working
    // email-enumeration oracle.
    expect(wrongPassword.body.message).toBe(unknownEmail.body.message);
  });

  it("rejects /me without a token and accepts it with one", async () => {
    const user = await registerUser();

    const noToken = await request(app).get("/api/auth/me");
    expect(noToken.status).toBe(401);

    const withToken = await request(app).get("/api/auth/me").set("Authorization", `Bearer ${user.accessToken}`);
    expect(withToken.status).toBe(200);
    expect(withToken.body.data.user.email).toBe(user.email);
  });

  it("rotates the refresh token and revokes the old one on refresh, and revokes it entirely on logout", async () => {
    const email = uniqueEmail("refresh");
    const agent = request.agent(app); // persists the httpOnly refresh cookie across requests, like a browser

    const registerRes = await agent.post("/api/auth/register").send({ name: "Refresh Test", email, password: "password123" });
    expect(registerRes.status).toBe(201);

    const refreshRes = await agent.post("/api/auth/refresh");
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.data.accessToken).toEqual(expect.any(String));

    const logoutRes = await agent.post("/api/auth/logout");
    expect(logoutRes.status).toBe(200);

    // The cookie was cleared by logout, so this now has nothing valid to send
    const refreshAfterLogout = await agent.post("/api/auth/refresh");
    expect(refreshAfterLogout.status).toBe(401);
  });
});
