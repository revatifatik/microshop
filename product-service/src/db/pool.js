import pg from "pg";
import { env } from "../config/env.js";

const { Pool } = pg;

export const pool = new Pool({
    connectionString: env.databaseUrl,
})

export async function healthCheckDB() {
    try {
        await pool.query('SELECT 1');
        console.log("Database connection is healthy");
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1); // Exit the process if the database connection fails
    }   
}

export async function closePool() {
    try {
        await pool.end();
        console.log("Database pool closed successfully");
    } catch (error) {
        console.error("Error closing database pool:", error);
    }
}