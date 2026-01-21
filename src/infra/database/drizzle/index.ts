import { drizzle } from "drizzle-orm/mysql2";
import { createPool } from "mysql2/promise";
import * as dotenv from "dotenv";
import * as schema from "./schema";

dotenv.config();

export const pool = createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'admin',
  database: process.env.DB_NAME || 'todo_ddd_db',
  connectionLimit: JSON.parse(process.env.DB_CONNECTION_LIMIT || '10')
});

export const db = drizzle(pool, { schema, mode: "default" });
