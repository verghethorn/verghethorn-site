// Клик по контакту на verghethorn.com (Instagram, YouTube, TikTok, почта, Telegram, WhatsApp) → уведомление владельцу в Telegram.
// Анонимно: только какая ссылка и на какой странице. Лимит: с одного IP не больше 6 уведомлений в час, одинаковый клик — раз в 10 минут.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const TG = `https://api.telegram.org/bot${Deno.env.get('TELEGRAM_BOT_TOKEN')}`;
const ORIGINS = ['https://verghethorn.com', 'https://www.verghethorn.com'];
const KINDS: Record<string, string> = { instagram: '📸 Instagram', youtube: '▶️ YouTube', tiktok: '🎵 TikTok', email: '✉️ почту', telegram: '💬 Telegram', whatsapp: '🟢 WhatsApp' };
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') ?? '';
  const cors = { 'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0], Vary: 'Origin' };
  if (req.method !== 'POST' || !ORIGINS.includes(origin)) return new Response('forbidden', { status: 403, headers: cors });
  const b = JSON.parse((await req.text().catch(() => '{}')) || '{}');
  const kind = String(b.kind ?? '');
  if (!KINDS[kind]) return new Response('ok', { headers: cors });
  let page = '';
  try { const u = new URL(String(b.page ?? '')); if (ORIGINS.includes(u.origin)) page = u.pathname; } catch { /* ignore */ }
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
  const ipHash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + 'vd-salt')))).slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
  const hourAgo = new Date(Date.now() - 3600e3).toISOString();
  const { data: recent } = await db.from('site_clicks').select('kind,created_at').eq('ip_hash', ipHash).gt('created_at', hourAgo);
  const rows = recent ?? [];
  const dup = rows.some((r) => r.kind === kind && Date.parse(r.created_at) > Date.now() - 600e3);
  await db.from('site_clicks').insert({ kind, page, ip_hash: ipHash });
  if (dup || rows.length >= 6) return new Response('ok', { headers: cors });
  const { data: o } = await db.from('settings').select('value').eq('key', 'owner_tg_chat_id').single();
  const hot = kind === 'telegram' || kind === 'whatsapp' || kind === 'email';
  const text = `${hot ? '🔥 ' : '👀 '}На сайте нажали на ${KINDS[kind]}\nСтраница: ${esc(page || '/')}${hot ? '\nВозможно, сейчас вам напишут.' : ''}`;
  await fetch(TG + '/sendMessage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: o?.value, text, disable_web_page_preview: true, disable_notification: !hot }) }).catch(() => {});
  return new Response('ok', { headers: cors });
});
