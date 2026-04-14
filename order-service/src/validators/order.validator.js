import { z } from "zod";

const createOrderSchema = z.object({
  product_id: z.coerce.number().int().positive("Product ID must be a positive integer"),
  quantity: z.coerce.number().int().positive("Quantity must be a positive integer"),
});

export function validateCreateOrder(req, res, next) {
  const parsed = createOrderSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
      requestId: req.requestId,
    });
  }

  req.validatedBody = parsed.data;
  next();
}