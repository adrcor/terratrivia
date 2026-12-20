# db/lib

`db/schema.sql` is used as the source of truth for the database schema. Atlas writes the migrations from its changes, and Kysely applies them.

| Command                  |                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `bun db:migrate`         | applies the pending migrations                                                         |
| `bun db:generate <name>` | writes the migration for `schema.sql`'s changes                                        |
| `bun db:diff`            | whether `schema.sql` and the migrations agree                                          |
| `bun db:hash`            | after editing a migration by hand                                                      |
| `bun db:validate`        | whether the migrations are as they were hashed                                         |
| `bun db:down`            | reverts the latest migration (local database only)                                     |
| `bun db:reset`           | starts again from nothing, then runs `db/seed.ts` if there's one (local database only) |

`db:generate`, `db:diff` and `db:down` need Atlas and its throwaway database (infra repo, `postgres/`).

## better-auth's tables

`bunx @better-auth/cli generate`, to copy into `schema.sql`. It only writes what's missing from the database.
