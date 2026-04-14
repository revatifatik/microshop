import { z } from "zod";

const createProductSchema = z.object({
    name: z.string().trim().min(1, "Name is required"),
    price: z.coerce.number().positive("Price must be a positive number")
});

export function validateCreateProduct(req, res, next) {
    const parsed = createProductSchema.safeParse(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            error: "Validation failed",
            details: parsed.error.issues.map(issue => ({
                path: issue.path.join('.'),
                message: issue.message
            })),
            requestId: req.requestId
        });
    }
    req.validatedBody = parsed.data;
    next();
}