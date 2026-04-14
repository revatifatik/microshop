import { Router } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

function buildProxy(target, serviceName, pathFilter, pathRewrite) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    pathFilter,
    pathRewrite,
    on: {
      error: (err, req, res) => {
        console.error(
          JSON.stringify({
            requestId: req.requestId,
            service: serviceName,
            method: req.method,
            path: req.originalUrl,
            message: err.message,
          })
        );

        if (res.headersSent) {
          return;
        }

        res.writeHead(502, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            error: `${serviceName} is unavailable`,
            requestId: req.requestId,
          })
        );
      },
    },
  });
}

export function createProxyRouter({ productServiceUrl, orderServiceUrl }) {
  const router = Router();

  router.use(
    buildProxy(
      productServiceUrl,
      "product-service",
      ["/products", "/add-products"],
      (path) => path.replace(/^\/add-products/, "/products")
    )
  );

  router.use(
    buildProxy(
      orderServiceUrl,
      "order-service",
      ["/orders", "/add-orders"],
      (path) => path.replace(/^\/add-orders/, "/orders")
    )
  );

  return router;
}
