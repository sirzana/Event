import mysql from 'mysql2/promise';

// Reuse one pool across hot reloads in development so we do not run out of connections.
const globalForDb = globalThis;

export const pool =
  globalForDb.__mysqlPool ??
  mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    // Return DATE and TIME columns as plain strings (no timezone surprises).
    dateStrings: true,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForDb.__mysqlPool = pool;
}

export async function query(sql, params = []) {
  const [rows] = await pool.query(sql, params);
  return rows;
}
