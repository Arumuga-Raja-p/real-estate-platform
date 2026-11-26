// Safety net, not the primary cleanup mechanism - each test file's own
// afterAll already deletes what it created. This only matters if a test
// file crashed before its afterAll ran, leaving rows behind.
// Imports ../src/config/prisma (not a bare `new PrismaClient()`) so this
// reuses the same @prisma/adapter-pg setup the app itself uses, and so
// env.ts's dotenv.config() side effect runs and DATABASE_URL is loaded.
module.exports = async function globalTeardown() {
  const { prisma } = require("../src/config/prisma");
  const { count } = await prisma.user.deleteMany({
    where: { email: { endsWith: "@jest-test.local" } },
  });
  if (count > 0) {
    console.log(`[globalTeardown] cleaned up ${count} leftover test user(s)`);
  }
  await prisma.$disconnect();
};
