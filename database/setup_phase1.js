const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

function loadLocalEnv() {
  const file = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
}

async function main() {
  loadLocalEnv();
  const rootPassword = process.env.SETUP_DB_PASSWORD;
  if (!rootPassword) throw new Error('SETUP_DB_PASSWORD is required.');

  const root = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: 'root',
    password: rootPassword,
    allowPublicKeyRetrieval: true,
    multipleStatements: true,
  });

  try {
    await root.query(
      'CREATE DATABASE IF NOT EXISTS event_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci'
    );
    await root.query(
      "CREATE USER IF NOT EXISTS 'event_user'@'localhost' IDENTIFIED BY 'Event12345@'"
    );
    await root.query(
      "ALTER USER 'event_user'@'localhost' IDENTIFIED BY 'Event12345@'"
    );
    await root.query(
      "GRANT ALL PRIVILEGES ON event_management.* TO 'event_user'@'localhost'"
    );
    await root.query('FLUSH PRIVILEGES');

    const migration = fs.readFileSync(
      path.join(__dirname, 'migrations', '001_phase1_auth_rbac.sql'),
      'utf8'
    );
    await root.query(migration);
  } finally {
    await root.end();
  }

  console.log('Phase 1 migration applied and event_user is ready.');
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
