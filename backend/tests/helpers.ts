import request from "supertest";
import app from "../src/app";
import { prisma } from "../src/config/prisma";

// Every test user's email carries this suffix, so a single afterAll per
// file (and the global teardown safety net) can find and delete exactly
// the rows this test run created - never anything a real person made.
export const TEST_EMAIL_SUFFIX = "@jest-test.local";

let counter = 0;
export function uniqueEmail(label: string) {
  counter += 1;
  return `${label}-${Date.now()}-${counter}${TEST_EMAIL_SUFFIX}`;
}

export interface TestUser {
  id: string;
  email: string;
  accessToken: string;
}

export async function registerUser(
  overrides: Partial<{ name: string; email: string; password: string }> = {}
): Promise<TestUser> {
  const payload = {
    name: overrides.name ?? "Test User",
    email: overrides.email ?? uniqueEmail("user"),
    password: overrides.password ?? "password123",
  };
  const res = await request(app).post("/api/auth/register").send(payload);
  if (res.status !== 201) {
    throw new Error(`registerUser failed: ${res.status} ${JSON.stringify(res.body)}`);
  }
  return {
    id: res.body.data.user.id,
    email: payload.email,
    accessToken: res.body.data.accessToken,
  };
}

export async function createProperty(
  accessToken: string,
  overrides: Record<string, unknown> = {}
) {
  const payload = {
    title: "Test Property Listing",
    description: "A listing created only for automated integration tests to exercise against",
    city: "Chennai",
    locality: "Adyar",
    address: "1 Test Street",
    price: 5000000,
    propertyType: "APARTMENT",
    bedrooms: 2,
    bathrooms: 2,
    area: 1000,
    furnishingStatus: "UNFURNISHED",
    ...overrides,
  };
  const res = await request(app).post("/api/properties").set("Authorization", `Bearer ${accessToken}`).send(payload);
  if (res.status !== 201) {
    throw new Error(`createProperty failed: ${res.status} ${JSON.stringify(res.body)}`);
  }
  return res.body.data.property as { id: string; [key: string]: unknown };
}

// Cascade deletes (users.properties, properties.images, properties.inquiries,
// users.refreshTokens) are already defined in schema.prisma (Module 3), so
// deleting the user is enough to clean up everything a test file created.
// Also disconnects the pg pool - each test file gets its own isolated
// module registry (and therefore its own prisma instance/pool), so closing
// it here doesn't affect any other test file's connection. Without this,
// Jest's process hangs after the run waiting for the open pool.
export async function cleanupTestUsers() {
  await prisma.user.deleteMany({ where: { email: { endsWith: TEST_EMAIL_SUFFIX } } });
  await prisma.$disconnect();
}

export { app };
