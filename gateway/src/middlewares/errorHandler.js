export function notFound(req, res) {
  res.status(404).json({
    error: "Route not found",
    requestId: req.requestId,
  });
}

export function errorHandler(err, req, res, next) {
  const statusCode = Number(err.statusCode) || 500;

  console.error(
    JSON.stringify({
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode,
      message: err.message,
      stack: err.stack,
    })
  );

  res.status(statusCode).json({
    error: statusCode === 500 ? "Internal Server Error" : err.message,
    requestId: req.requestId,
  });
}
