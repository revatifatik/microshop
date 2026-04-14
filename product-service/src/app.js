import express from "express";
import cors from "cors";
import helmet from "helmet";
import productRoutes from "./routes/product.routes.js";
import { healthCheckDB } from "./db/pool.js";
import { requestId } from "./middlewares/requestId.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";
import { requestLogger } from "./middlewares/logger.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(requestId);
app.use(requestLogger);


app.get("/health", async (req, res) => {
    res.json({
    status: "ok",
    service: "product-service",
  });
});

app.get("/ready", async (req, res, next) => {
  try {
    await healthCheckDB();
    res.json({ status: "ready", service: "product-service" });
    } catch (error) {
    error.statusCode = 503;
    next(error)
  }
});

app.use(productRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;