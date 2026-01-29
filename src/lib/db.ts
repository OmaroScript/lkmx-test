import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __pgPool: Pool | undefined;
}

function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("Missing DATABASE_URL environment variable");
  }
  return url;
}

export function getPool(): Pool {
  // Reuse pool in dev to avoid too many connections on hot reload
  if (process.env.NODE_ENV !== "production") {
    if (!global.__pgPool) {
      global.__pgPool = new Pool({ connectionString: getDatabaseUrl() });
    }
    return global.__pgPool;
  }

  return new Pool({ connectionString: getDatabaseUrl() });
}
