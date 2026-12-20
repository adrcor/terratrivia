export function databaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is required");
  return url;
}

/** Fail if production environment */
export function localDatabaseUrl(): string {
  const url = databaseUrl();
  const host = new URL(url).hostname;
  if (process.env.NODE_ENV === "production" || !["localhost", "127.0.0.1"].includes(host))
    throw new Error(`only for a local database, not ${host}`);
  return url;
}
