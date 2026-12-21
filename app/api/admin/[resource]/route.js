import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, verifyActiveStaffSession, canView, canManage } from '@/lib/admin-auth';
import { query } from '@/lib/db';

const config = {
  events: ['slug','title','description','category','venue','city','event_date','start_time','capacity','image_url','status','seo_title','seo_description'],
  blogs: ['slug','title','excerpt','cover_image','content','status','published_at','seo_title','seo_description'],
  gallery: ['title','image_url','alt_text','sort_order'],
  testimonials: ['name','role','quote','image_url','is_featured'],
  clients: ['name','logo_url','website_url','sort_order'],
};

async function auth() { return await verifyActiveStaffSession(cookies().get(ADMIN_COOKIE)?.value); }

function forbidden(resource, method, session) {
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!config[resource]) return NextResponse.json({ error: 'Unknown resource' }, { status: 404 });
  const allowed = method === 'view'
    ? canView(session, resource)
    : canManage(session, resource);
  if (!allowed) return NextResponse.json({ error: `Your ${session.role} role cannot ${method} ${resource}.` }, { status: 403 });
  return null;
}

function validateOrigin(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true;
  try { return new URL(origin).host === host; } catch { return false; }
}

async function audit(session, action, resource, id, request) {
  try {
    await query(
      `INSERT INTO audit_logs (username, action, entity_type, entity_id, ip_address, user_agent)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [session?.username || null, action, resource, id ? String(id) : null,
       request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null,
       request.headers.get('user-agent')?.slice(0, 500) || null]
    );
  } catch {}
}

function cleanHtml(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<\s*(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(["']).*?\1/gi, '')
    .replace(/javascript\s*:/gi, '');
}

export async function GET(request, { params }) {
  const session = await auth();
  const denied = forbidden(params.resource, 'view', session);
  if (denied) return denied;
  try {
    const order = params.resource === 'gallery' || params.resource === 'clients' ? 'ORDER BY sort_order ASC, id DESC' : 'ORDER BY id DESC';
    return NextResponse.json(await query(`SELECT * FROM ${params.resource} ${order}`));
  } catch (err) {
    return NextResponse.json({ error: 'Database error', detail: err.message }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  const session = await auth();
  const denied = forbidden(params.resource, 'create', session);
  if (denied) return denied;
  if (!validateOrigin(request)) return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  const fields = config[params.resource];
  if (!fields) return NextResponse.json({ error: 'Unknown resource' }, { status: 404 });
  const body = await request.json();
  const values = fields.map((field) => field === 'content' ? cleanHtml(body[field]) : body[field] ?? null);
  try {
    const [placeholders, names] = [fields.map(() => '?').join(','), fields.join(',')];
    const result = await query(`INSERT INTO ${params.resource} (${names}) VALUES (${placeholders})`, values);
    await audit(session, 'admin.record.created', params.resource, result.insertId, request);
    return NextResponse.json({ id: result.insertId }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Could not save record', detail: err.message }, { status: 400 });
  }
}

export async function PUT(request, { params }) {
  const session = await auth();
  const denied = forbidden(params.resource, 'update', session);
  if (denied) return denied;
  if (!validateOrigin(request)) return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  const fields = config[params.resource];
  if (!fields) return NextResponse.json({ error: 'Unknown resource' }, { status: 404 });
  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const set = fields.map((field) => `${field} = ?`).join(',');
  const values = fields.map((field) => field === 'content' ? cleanHtml(body[field]) : body[field] ?? null);
  try {
    await query(`UPDATE ${params.resource} SET ${set} WHERE id = ?`, [...values, body.id]);
    await audit(session, 'admin.record.updated', params.resource, body.id, request);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: 'Could not update record', detail: err.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const session = await auth();
  const denied = forbidden(params.resource, 'delete', session);
  if (denied) return denied;
  if (!validateOrigin(request)) return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await query(`DELETE FROM ${params.resource} WHERE id = ?`, [body.id]);
  await audit(session, 'admin.record.deleted', params.resource, body.id, request);
  return NextResponse.json({ ok: true });
}
