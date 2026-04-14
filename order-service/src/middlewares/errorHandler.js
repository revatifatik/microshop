export function notFound(req, res) {
    res.status(404).json({ error: "Not Found", requestId: req.requestId });
}


export function errorHandler(err, req, res, next) {
    const statusCode = Number(err.statusCode) || 500;

    console.error(
        JSON.stringify({
            requestId: req.requestId,
            error: err.message,
            stack: err.stack,
            message: err.message,
            path: req.originalUrl,
            method: req.method,
        })
    );

    res.status(statusCode).json({
        error: statusCode === 500 ? "Internal Server Error" : err.message,
        requestId: req.requestId,
    });
}