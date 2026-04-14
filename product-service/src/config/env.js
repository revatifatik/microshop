import dotenv from "dotenv";

dotenv.config();

export const env = {
    port: Number(process.env.PORT) || 4001,
    databaseUrl: process.env.DATABASE_URL || "postgres://postgres:postgre@localhost:5432/microshop",
    nodeEnv: process.env.NODE_ENV || "development",
}

if(!env.databaseUrl) {
    throw new Error("DATABASE_URL is not defined in environment variables");    
}