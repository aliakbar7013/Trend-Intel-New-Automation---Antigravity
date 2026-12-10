import fs from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';

const queuePath = path.join(process.cwd(), 'content', 'topic-queue.json');

export async function POST(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { keyword, bank_or_tag, cluster } = await req.json();
    if (!keyword || typeof keyword !== 'string') {
      return NextResponse.json({ error: 'Keyword is required' }, { status: 400 });
    }

    const queue = fs.existsSync(queuePath) ? JSON.parse(fs.readFileSync(queuePath, 'utf8')) : [];
    const nextId = queue.reduce((max: number, q: { id?: number }) => Math.max(max, q.id || 0), 0) + 1;

    queue.push({
      id: nextId,
      keyword: keyword.trim(),
      bank_or_tag: (bank_or_tag || 'Chase').trim(),
      cluster: (cluster || 'bank-fees').trim(),
      status: 'pending',
    });

    fs.writeFileSync(queuePath, JSON.stringify(queue, null, 2), 'utf8');
    return NextResponse.json({ ok: true, id: nextId });
  } catch {
    return NextResponse.json({ error: 'Failed to update queue' }, { status: 500 });
  }
}
