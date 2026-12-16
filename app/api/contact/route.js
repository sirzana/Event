import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v) => (typeof v === 'string' ? v.trim() : '');

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success and store nothing.
  if (clean(body.website)) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone);
  const subject = clean(body.subject);
  const message = clean(body.message);

  const errors = {};
  if (name.length < 2 || name.length > 100) errors.name = 'Enter your full name.';
  if (!emailPattern.test(email) || email.length > 150) errors.email = 'Enter a valid email address.';
  if (phone && !/^[0-9+()\-\s]{7,20}$/.test(phone)) errors.phone = 'Enter a valid phone number.';
  if (subject.length > 150) errors.subject = 'Keep the subject under 150 characters.';
  if (message.length < 10 || message.length > 3000)
    errors.message = 'Write between 10 and 3000 characters.';

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: 'Please check the highlighted fields.', errors }, { status: 422 });
  }

  try {
    await query(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || null, subject || null, message]
    );
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error('[api/contact] insert failed:', err.message);
    return NextResponse.json(
      { error: 'We could not save your message right now. Please try again in a few minutes.' },
      { status: 500 }
    );
  }
}
