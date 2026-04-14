import { pool } from "../db/pool.js";

export async function getOrders(req, res, next) {
  try {
    const { rows } = await pool.query(
      `
      SELECT o.id, o.product_id, o.quantity, p.name, p.price
      FROM orders o
      JOIN products p ON p.id = o.product_id
      ORDER BY o.id ASC
      `
    );
    return res.json(rows);
  } catch (error) {
    return next(error);
  }
}

export async function createOrder(req, res, next) {
  try {
    const { product_id, quantity } = req.validatedBody;

    const { rows, rowCount } = await pool.query(
      `
      WITH inserted AS (
        INSERT INTO orders (product_id, quantity)
        VALUES ($1, $2)
        RETURNING id, product_id, quantity
      )
      SELECT i.id, i.product_id, i.quantity, p.name, p.price
      FROM inserted i
      JOIN products p ON p.id = i.product_id
      `,
      [product_id, quantity]
    );

    if (rowCount === 0) {
      return res.status(400).json({
        error: "Invalid product_id or missing matching product",
        requestId: req.requestId,
      });
    }

    return res.status(201).json(rows[0]);
  } catch (error) {
    return next(error);
  }
}