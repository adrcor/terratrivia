import { connect, migrate } from "./migrator";
import { localDatabaseUrl } from "./url";
import { sql } from "kysely";
import { existsSync } from "node:fs";
import * as path from "node:path";

const url = localDatabaseUrl();
const db = connect(url);
await sql.raw("DROP SCHEMA public CASCADE; CREATE SCHEMA public;").execute(db);
await db.destroy();
await migrate(url);

const seed = path.join(import.meta.dir, "../seed.ts");
if (existsSync(seed)) {
  const run = Bun.spawn(["bun", seed], { stdio: ["inherit", "inherit", "inherit"] });
  if ((await run.exited) !== 0) throw new Error("db/seed.ts failed");
}
console.log("database reset");
