import crypto from 'crypto';
import { query } from './db';

export const ADMIN_COOKIE = 'utsav_admin';

export const ROLE_PERMISSIONS = {
  super_admin: ['*'],
  admin: ['*'],
  editor: ['events', 'blogs', 'gallery', 'testimonials', 'clients'],
  author: ['blogs'],
  viewer: ['events', 'blogs', 'gallery', 'testimonials', 'clients'],
};

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== 'string') return false;
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, expected] = parts;
  const actual = crypto.scryptSync(password, salt, 64).toString('hex');
  const actualBuffer = Buffer.from(actual, 'hex');
  const expectedBuffer = Buffer.from(expected, 'hex');
  return actualBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(actualBuffer, expectedBuffer);
}

export function getUsers() {
  if (!process.env.ADMIN_PASSWORD) return [];
  try {
    if (process.env.ADMIN_USERS) {
      const users = JSON.parse(process.env.ADMIN_USERS);
      if (Array.isArray(users)) return users;
    }
  } catch {
    // Fall back to the single administrator credentials below.
  }
  return [{
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'change-me',
    role: 'super_admin',
  }];
}

export async function verifyCredentials(username, password) {
  try {
    const users = await query(
      `SELECT u.id, u.full_name, u.username, u.password_hash, u.is_active, u.locked_until,
              r.slug AS role
       FROM users u
       LEFT JOIN roles r ON r.id = u.role_id
       WHERE u.account_type = 'staff' AND u.username = ?
       LIMIT 1`,
      [username]
    );
    const dbUser = users[0];
    if (dbUser) {
      if (!dbUser.is_active) return null;
      if (dbUser.locked_until && new Date(dbUser.locked_until) > new Date()) return null;
      if (!verifyPassword(password, dbUser.password_hash)) {
        await query(
          `UPDATE users
           SET failed_login_count = failed_login_count + 1,
               locked_until = CASE WHEN failed_login_count + 1 >= 5
                                   THEN DATE_ADD(NOW(), INTERVAL 15 MINUTE)
                                   ELSE locked_until END
           WHERE id = ?`,
          [dbUser.id]
        );
        return null;
      }
      await query(
        'UPDATE users SET failed_login_count = 0, last_login_at = NOW(), locked_until = NULL WHERE id = ?',
        [dbUser.id]
      );
      if (!ROLE_PERMISSIONS[dbUser.role]) return null;
      return { id: dbUser.id, username: dbUser.username, role: dbUser.role, fullName: dbUser.full_name };
    }
  } catch (err) {
    // The migration may not have run yet. Preserve the configured fallback below.
    console.error('[auth] staff database lookup failed:', err.message);
  }

  const user = getUsers().find((item) =>
    item.username === username &&
    item.password === password &&
    ROLE_PERMISSIONS[item.role]
  );
  return user ? { username: user.username, role: user.role } : null;
}

export function signSession(username, role = 'viewer') {
  const secret = process.env.ADMIN_SESSION_SECRET || 'development-only-change-this';
  const payload = Buffer.from(JSON.stringify({
    sid: crypto.randomUUID(),
    username,
    role,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  })).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifySession(token) {
  if (!token) return null;
  try {
    const [payload, signature] = token.split('.');
    const secret = process.env.ADMIN_SESSION_SECRET || 'development-only-change-this';
    const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
    if (signature.length !== expected.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (data.exp <= Date.now()) return null;
    if (!ROLE_PERMISSIONS[data.role]) return null;
    return data;
  } catch {
    return null;
  }
}

export async function verifyActiveStaffSession(token) {
  const session = verifySession(token);
  if (!session) return null;
  try {
    const rows = await query(
      `SELECT id FROM staff_sessions
       WHERE id = ? AND revoked_at IS NULL AND expires_at > NOW()
       LIMIT 1`,
      [session.sid]
    );
    return rows[0] ? session : null;
  } catch {
    // The staff_sessions table is optional until the migration is applied.
    return session;
  }
}

export function canAccess(session, resource) {
  if (!session) return false;
  const permissions = ROLE_PERMISSIONS[session.role] || [];
  return permissions.includes('*') || permissions.includes(resource);
}

export function canView(session, resource) {
  return canAccess(session, resource);
}

export function canManage(session, resource) {
  if (!session) return false;
  const permissions = ROLE_PERMISSIONS[session.role] || [];
  if (session.role === 'viewer') return false;
  return permissions.includes('*') || permissions.includes(resource);
}
