import { migrate } from "./migrator";
import { databaseUrl } from "./url";

await migrate(databaseUrl());
