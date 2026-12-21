
import mysql from 'mysql2/promise';

// Reuse one pool across development hot reloads.
const globalForDb = globalThis;

export const pool =
  globalForDb.__mysqlPool ??
  mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'event_management',
    ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined,
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 5,
    dateStrings: true,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForDb.__mysqlPool = pool;
}

export async function query(sql, params = []) {
  const [rows] = await pool.query(sql, params);
  return rows;
}
