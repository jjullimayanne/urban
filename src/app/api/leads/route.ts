import { NextRequest, NextResponse } from 'next/server';
import { leadSchema } from '@/lib/validation';
import { insertLead } from '@/lib/db';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
  const { allowed } = checkRateLimit(ip);

  if (!allowed) {
    return NextResponse.json(
      { error: 'Muitas requisições. Tente novamente em breve.' },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dados inválidos.', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await insertLead(parsed.data);

    // TODO: Send confirmation email via Resend
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'UrbanScore <noreply@urbanscore.com.br>',
    //   to: parsed.data.email,
    //   subject: 'Bem-vindo ao UrbanScore!',
    //   html: `<p>Olá ${parsed.data.name}, você entrou na lista de acesso antecipado!</p>`,
    // });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[API:leads] Error:', err);
    return NextResponse.json(
      { error: 'Erro interno. Tente novamente.' },
      { status: 500 }
    );
  }
}
