import app from "./app.js";
import { env } from "./config/env.js";
import { closePool } from "./db/pool.js";

const server = app.listen(env.port, () => {
  console.log(`product service is running on port ${env.port}`);
});

async function shutdown(signal) {
  console.log(`${signal} received, shutting down product-service...`);

  server.close(async () => {
    try {
      await closePool();
      console.log("product-service shutdown complete");
      process.exit(0);
    } catch (error) {
      console.error("shutdown failed", error);
      process.exit(1);
    }
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));