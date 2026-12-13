import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

export function createDbClient() {
  const url = process.env.DATABASE_URL || "file:./local.db";
  const authToken = process.env.DATABASE_AUTH_TOKEN;

  const client = createClient({
    url,
    authToken,
  });

  return drizzle(client);
}

export type Db = ReturnType<typeof createDbClient>;
