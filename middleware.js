import { NextResponse } from 'next/server';

export function middleware(request) {
  if (request.nextUrl.pathname === '/admin/login') return NextResponse.next();
  if (!request.cookies.get('utsav_admin')) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*'] };
