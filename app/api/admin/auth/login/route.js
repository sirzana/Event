import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, signSession, verifyCredentials } from '@/lib/admin-auth';
import { query } from '@/lib/db';

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const username = String(body.username || '').trim();
  const password = String(body.password || '');
  const user = await verifyCredentials(username, password);
  if (!user) {
    try {
      await query(
        `INSERT INTO audit_logs (username, action, ip_address, user_agent, details)
         VALUES (?, 'staff.login_failed', ?, ?, JSON_OBJECT('username', ?))`,
        [username || null, request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null,
          request.headers.get('user-agent')?.slice(0, 500) || null, username]
      );
    } catch {}
    return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  const token = signSession(user.username, user.role);
  if (user.id) {
    try {
      const payload = JSON.parse(Buffer.from(token.split('.')[0], 'base64url').toString());
      await query(
        `INSERT INTO staff_sessions (id, user_id, role_id, ip_address, user_agent, expires_at)
         SELECT ?, ?, r.id, ?, ?, DATE_ADD(NOW(), INTERVAL 8 HOUR)
         FROM users u LEFT JOIN roles r ON r.id = u.role_id WHERE u.id = ?`,
        [payload.sid, user.id, request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null,
          request.headers.get('user-agent')?.slice(0, 500) || null, user.id]
      );
      await query(
        `INSERT INTO audit_logs (user_id, username, action, ip_address, user_agent)
         VALUES (?, ?, 'staff.login_success', ?, ?)`,
        [user.id, user.username, request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null,
          request.headers.get('user-agent')?.slice(0, 500) || null]
      );
    } catch (err) {
      console.error('[auth] could not create staff session record:', err.message);
    }
  }
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 8 * 60 * 60,
  });
  return response;
}
