/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["<rootDir>/tests/**/*.test.ts"],
  testTimeout: 15000,
  // Supertest spins an ephemeral in-process server per test file, hitting
  // the real Express app + real Neon dev DB (no mocks) - so test files that
  // mutate shared state (rate limiters, DB rows) run one at a time, not in
  // parallel workers, to avoid cross-file interference.
  maxWorkers: 1,
  globalTeardown: "<rootDir>/tests/globalTeardown.ts",
};
