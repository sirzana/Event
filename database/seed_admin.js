const mysql = require('mysql2/promise');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

function loadLocalEnv() {
  const file = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

async function main() {
  loadLocalEnv();
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error('Set ADMIN_PASSWORD before running database/seed_admin.js');

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'event_management',
    ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined,
    allowPublicKeyRetrieval: true,
  });
  try {
    await connection.execute(
      `INSERT INTO users (role_id, full_name, username, password_hash, account_type, is_active)
       SELECT r.id, 'System Administrator', ?, ?, 'staff', 1
       FROM roles r WHERE r.slug = 'super_admin'
       ON DUPLICATE KEY UPDATE role_id = VALUES(role_id),
                               password_hash = VALUES(password_hash),
                               is_active = 1,
                               failed_login_count = 0,
                               locked_until = NULL`,
      [username, hashPassword(password)]
    );
  } finally {
    await connection.end();
  }
  console.log(`Staff administrator '${username}' is ready.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
