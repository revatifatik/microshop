import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { requestId } from "./middlewares/requestId.js";
import { requestLogger } from "./middlewares/logger.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";
import { createProxyRouter } from "./routes/proxy.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestId);
app.use(requestLogger);

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "gateway" });
});

async function checkServiceHealth(baseUrl) {
  const response = await fetch(`${baseUrl}/health`, {
    signal: AbortSignal.timeout(1500),
  });

  if (!response.ok) {
    throw new Error(`Health check failed for ${baseUrl}`);
  }
}

app.get("/ready", async (req, res, next) => {
  try {
    await Promise.all([
      checkServiceHealth(env.productServiceUrl),
      checkServiceHealth(env.orderServiceUrl),
    ]);

    res.json({ status: "ready", service: "gateway" });
  } catch (error) {
    error.statusCode = 503;
    next(error);
  }
});

app.use(
  createProxyRouter({
    productServiceUrl: env.productServiceUrl,
    orderServiceUrl: env.orderServiceUrl,
  })
);

app.use(notFound);
app.use(errorHandler);

export default app;
