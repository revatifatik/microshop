import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  productServiceUrl: process.env.PRODUCT_SERVICE_URL || "http://localhost:4001",
  orderServiceUrl: process.env.ORDER_SERVICE_URL || "http://localhost:4002",
  nodeEnv: process.env.NODE_ENV || "development",
};
