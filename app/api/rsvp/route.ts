import { audiences, type Audience } from '@/content/event';
import { formatPhone, phoneDigits, PHONE_DIGITS } from '@/lib/phone';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* ---------- rate limit: не больше 5 заявок за 10 минут с одного IP ----------
 * Хранится в памяти инстанса. На Vercel у каждой функции свой экземпляр,
 * так что это мягкая защита от спама, а не строгий лимит. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_REQUESTS;
}

function clientIp(req: Request): string {
  return (
    req.headers.get('x-real-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  );
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';

function json(body: object, status = 200) {
  return Response.json(body, { status });
}

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Honeypot: настоящий человек это поле не видит и не заполняет.
  // Боту отвечаем «успехом», чтобы он не пытался снова.
  if (clean(data.website, 200)) return json({ ok: true });

  // Слишком быстрая отправка (меньше 2 секунд с открытия формы) тоже признак бота
  const startedAt = Number(data.startedAt);
  if (Number.isFinite(startedAt) && Date.now() - startedAt < 2000) return json({ ok: true });

  if (rateLimited(clientIp(req))) return json({ ok: false, error: 'rate_limited' }, 429);

  const name = clean(data.name, 120);
  const org = clean(data.org, 160);
  const position = clean(data.position, 120);
  const digits = phoneDigits(clean(data.phone, 40));
  const attending = data.attending === 'yes' ? 'yes' : data.attending === 'no' ? 'no' : null;
  const audience: Audience | null =
    data.audience === 'mfo' || data.audience === 'lombard' ? data.audience : null;

  const errors: Record<string, true> = {};
  if (name.split(' ').filter(Boolean).length < 2) errors.name = true;
  if (org.length < 2) errors.org = true;
  if (position.length < 2) errors.position = true;
  if (digits.length !== PHONE_DIGITS) errors.phone = true;
  if (!attending) errors.attending = true;
  if (Object.keys(errors).length) return json({ ok: false, error: 'validation', fields: errors }, 422);

  const when = new Intl.DateTimeFormat('ru-RU', {
    timeZone: 'Asia/Tashkent',
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date());

  const text = [
    `<b>${attending === 'yes' ? '✅ Придёт' : '❌ Не сможет'}</b> · деловой завтрак FlexSoft`,
    '',
    `<b>Тип:</b> ${audience ? audiences[audience].label : 'не выбран'}`,
    `<b>Имя:</b> ${escapeHtml(name)}`,
    `<b>Организация:</b> ${escapeHtml(org)}`,
    `<b>Должность:</b> ${escapeHtml(position)}`,
    `<b>Телефон:</b> ${formatPhone(digits)}`,
    `<b>Ответ:</b> ${attending === 'yes' ? 'Да, буду' : 'Не смогу'}`,
    '',
    `<i>${when} (Ташкент)</i>`,
  ].join('\n');

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    if (process.env.NODE_ENV !== 'production') {
      // В разработке без настроенного бота просто печатаем заявку в консоль
      console.info('[rsvp] TELEGRAM_* не заданы, заявка:\n' + text.replace(/<[^>]+>/g, ''));
      return json({ ok: true, dev: true });
    }
    console.error('[rsvp] TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы');
    return json({ ok: false, error: 'not_configured' }, 500);
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error('[rsvp] Telegram error', res.status, await res.text());
      return json({ ok: false, error: 'upstream' }, 502);
    }
  } catch (err) {
    console.error('[rsvp] Telegram request failed', err);
    return json({ ok: false, error: 'upstream' }, 502);
  }

  return json({ ok: true });
}
