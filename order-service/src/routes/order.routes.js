import { Router } from "express";
import { getOrders, createOrder } from "../controllers/order.controller.js";
import { validateCreateOrder } from "../validators/order.validator.js";

const router = Router();

router.get("/orders", getOrders);
router.post("/orders", validateCreateOrder, createOrder);

export default router;