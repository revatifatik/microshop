import { Router } from "express";
import { getProducts, createProduct } from "../controllers/product.controller.js";
import { validateCreateProduct } from "../validators/product.validator.js";

const router = Router();

router.get("/products", getProducts);
router.post("/products", validateCreateProduct, createProduct);

export default router;