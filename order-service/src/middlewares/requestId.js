import { customAlphabet } from "nanoid";

const createRequestId = customAlphabet("1234567890abcdef", 12);

export function requestId(req, res, next) {
    const incoming = req.headers["x-request-id"];

    const id = typeof incoming === "string" && incoming.trim() ? incoming : createRequestId();
    req.requestId = id;
    res.setHeader("X-Request-Id", id);
    next();
}