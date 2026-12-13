import type { Config } from "drizzle-kit";

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle/meta",
  dialect: "turso",
  dbCredentials: {
    url: process.env.DATABASE_URL || "file:./local.db",
  },
  verbose: true,
  strict: true,
} satisfies Config;
