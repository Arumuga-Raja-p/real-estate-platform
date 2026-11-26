import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { env } from "./env";

// ts-node-dev hot-reloads src/ on every save; without this global cache,
// each reload would open a fresh PrismaClient (and a fresh pg Pool),
// eventually exhausting Neon's pooled connection limit.
const globalForPrisma = global as unknown as { prisma?: PrismaClient };

function createPrismaClient() {
  // Runtime queries go through Neon's pooled (PgBouncer) endpoint, not the
  // direct one - this is a long-lived Express server making many short
  // queries, which is exactly what connection pooling is for.
  const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
