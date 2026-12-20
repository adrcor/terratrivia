import { Kysely, PostgresDialect, sql } from "kysely";
import { type Migration, Migrator } from "kysely/migration";
import { promises as fs } from "node:fs";
import * as path from "node:path";
import { Pool } from "pg";

export const FOLDER = path.join(import.meta.dir, "../migrations");

export function connect(url: string) {
  return new Kysely<unknown>({
    dialect: new PostgresDialect({ pool: new Pool({ connectionString: url }) }),
  });
}

export async function migrationNames(): Promise<string[]> {
  const files = await fs.readdir(FOLDER);
  return files
    .filter((f) => f.endsWith(".sql"))
    .map((f) => f.replace(/\.sql$/, ""))
    .sort();
}

async function getMigrations(): Promise<Record<string, Migration>> {
  return Object.fromEntries(
    (await migrationNames()).map((name) => [
      name,
      {
        up: async (db: Kysely<unknown>) => {
          await sql.raw(await fs.readFile(path.join(FOLDER, `${name}.sql`), "utf8")).execute(db);
        },
      },
    ]),
  );
}

export async function migrate(url: string) {
  const db = connect(url);
  try {
    const { error, results } = await new Migrator({
      db,
      provider: { getMigrations },
    }).migrateToLatest();
    if (error) {
      const failed = results?.find((r) => r.status === "Error")?.migrationName;
      console.error(`migration ${failed ?? ""} failed, none was applied`);
      throw error;
    }
    for (const r of results ?? []) console.log(`migration ${r.migrationName} applied`);
    if (!results?.length) console.log("database up to date");
  } finally {
    await db.destroy();
  }
}
