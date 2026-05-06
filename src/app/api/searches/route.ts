import { NextRequest, NextResponse } from 'next/server';
import { searchSchema } from '@/lib/validation';
import { insertSearch } from '@/lib/db';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
  const { allowed } = checkRateLimit(ip);

  if (!allowed) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = searchSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 });
    }

    await insertSearch(parsed.data);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[API:searches] Error:', err);
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}
