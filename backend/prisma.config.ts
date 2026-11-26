import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Prisma CLI commands (migrate, studio, db push) need a direct,
    // non-pooled connection - Neon's PgBouncer pooler doesn't support
    // the session-level features Migrate relies on.
    url: env("DIRECT_URL"),
  },
});
