import { NextResponse } from 'next/server';
import { ADMIN_COOKIE } from '@/lib/admin-auth';
import { cookies } from 'next/headers';
import { query } from '@/lib/db';
import { verifyActiveStaffSession } from '@/lib/admin-auth';

export async function POST() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  const session = await verifyActiveStaffSession(token);
  if (session?.sid) {
    try { await query('UPDATE staff_sessions SET revoked_at = NOW() WHERE id = ?', [session.sid]); } catch {}
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  return response;
}
