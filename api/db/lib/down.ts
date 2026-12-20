import { connect, migrationNames } from "./migrator";
import { localDatabaseUrl } from "./url";
import { sql } from "kysely";

const url = localDatabaseUrl();
const [previous, latest] = (await migrationNames()).slice(-2);
if (!previous || !latest) throw new Error("the first migration can't be reverted: bun db:reset");

const db = connect(url);
try {
  const { rows } = await sql<{ name: string }>`
    SELECT name FROM kysely_migration ORDER BY name DESC LIMIT 1
  `.execute(db);
  if (rows[0]?.name !== latest)
    throw new Error(`the database is at ${rows[0]?.name}, not at the latest migration, ${latest}`);

  const folder = "file://db/migrations?format=atlas";
  const atlas = Bun.spawn(
    ["atlas", "schema", "diff", "--env", "local", "-c", "file://db/lib/atlas.hcl"].concat(
      ["--from", folder, "--to", `${folder}&version=${previous.split("_")[0]}`],
    ),
    { stdio: ["inherit", "pipe", "inherit"] },
  );
  const revert = await new Response(atlas.stdout).text();
  if ((await atlas.exited) !== 0) throw new Error("atlas failed, nothing was changed");

  console.log(`${latest} -> ${previous}\n\n${revert}`);
  if (prompt("Apply it? [y/N]")?.toLowerCase() === "y") {
    await db.transaction().execute(async (tx) => {
      await sql.raw(revert).execute(tx);
      await sql`DELETE FROM kysely_migration WHERE name = ${latest}`.execute(tx);
    });
    console.log(`reverted ${latest}`);
  }
} finally {
  await db.destroy();
}
