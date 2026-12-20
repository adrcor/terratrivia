import { api } from "@/api";
import { PORT } from "@/env";

const server = Bun.serve({ fetch: api.fetch, port: PORT });
console.log(`listening on port ${PORT}`);

process.on("SIGTERM", async () => {
  await server.stop();
  process.exit(0);
});
