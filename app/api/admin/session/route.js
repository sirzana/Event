import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, verifyActiveStaffSession, ROLE_PERMISSIONS } from '@/lib/admin-auth';

export async function GET() {
  const session = await verifyActiveStaffSession(cookies().get(ADMIN_COOKIE)?.value);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({
    username: session.username,
    role: session.role,
    permissions: ROLE_PERMISSIONS[session.role] || [],
  });
}
