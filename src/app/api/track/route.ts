import { NextRequest, NextResponse } from 'next/server';
import { recordPageview } from '@/lib/analytics';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const path = typeof body.path === 'string' ? body.path : '/';
    if (path.startsWith('/admin')) {
      return NextResponse.json({ ok: true });
    }

    const ip =
      req.headers.get('cf-connecting-ip') ||
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      '127.0.0.1';
    const ua = req.headers.get('user-agent') || '';
    const countryCode =
      req.headers.get('cf-ipcountry') ||
      req.headers.get('x-vercel-ip-country') ||
      'Unknown';

    recordPageview({
      path,
      title: typeof body.title === 'string' ? body.title : path,
      referrer: typeof body.referrer === 'string' ? body.referrer : '',
      ip,
      ua,
      countryCode,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
