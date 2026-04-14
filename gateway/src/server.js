import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.port, () => {
  console.log(`gateway is running on port ${env.port}`);
});

function shutdown(signal) {
  console.log(`${signal} received, shutting down gateway...`);

  server.close(() => {
    console.log("gateway shutdown complete");
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
