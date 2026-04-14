import { pool } from "../db/pool.js";

export async function getProducts(req, res, next) {
    try {
        const { rows } = await pool.query(
            "SELECT id, name, price FROM products ORDER BY id ASC"
        );
        return res.json(rows);
    } catch (error) {
        return next(error);
    }
}

export async function createProduct(req, res, next) {
    try {
        const { name, price } = req.validatedBody;
        const { rows } = await pool.query(
            "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING id, name, price",
            [name, price]
        );
        return res.status(201).json(rows[0]);
    } catch (error) {
        return next(error);
    }
}