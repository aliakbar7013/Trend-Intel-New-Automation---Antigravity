import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, getAdminEmail, getAdminPassword, signSessionToken } from '@/lib/adminAuth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (
      (email || '').trim().toLowerCase() !== getAdminEmail().toLowerCase() ||
      password !== getAdminPassword()
    ) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE_NAME, signSessionToken(), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
