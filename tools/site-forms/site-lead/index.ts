// Заявка с сайта verghethorn.com → таблица site_leads → владельцу в Telegram.
// Публичная функция: CORS только для сайта, ловушка для ботов, лимиты длины, не больше 5 заявок с одного IP в час.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const TG = `https://api.telegram.org/bot${Deno.env.get('TELEGRAM_BOT_TOKEN')}`;
const ORIGINS = ['https://verghethorn.com', 'https://www.verghethorn.com'];
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));
const clip = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') ?? '';
  const cors = { 'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'content-type', Vary: 'Origin' };
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST' || !ORIGINS.includes(origin)) return new Response('forbidden', { status: 403, headers: cors });
  const b = await req.json().catch(() => ({}));
  if (b.website) return Response.json({ ok: true }, { headers: cors }); // ловушка: поле видят только боты
  const lead = { page: clip(b.page, 200), service: clip(b.service, 120), name: clip(b.name, 120), contact: clip(b.contact, 200), message: clip(b.message, 2000) };
  if (lead.contact.length < 3) return Response.json({ ok: false, error: 'contact' }, { status: 400, headers: cors });
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
  const ipHash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + 'vd-salt')))).slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
  const { count } = await db.from('site_leads').select('id', { count: 'exact', head: true }).eq('ip_hash', ipHash).gt('created_at', new Date(Date.now() - 3600e3).toISOString());
  if ((count ?? 0) >= 5) return Response.json({ ok: false, error: 'rate' }, { status: 429, headers: cors });
  await db.from('site_leads').insert({ ...lead, ip_hash: ipHash });
  const { data: o } = await db.from('settings').select('value').eq('key', 'owner_tg_chat_id').single();
  const text = `🌐 <b>Заявка с сайта</b>${lead.service ? ` · ${esc(lead.service)}` : ''}\n\n👤 ${esc(lead.name || '—')}\n📞 ${esc(lead.contact)}\n\n${esc(lead.message || '—')}\n\n<i>${esc(lead.page)}</i>`;
  const r = await fetch(TG + '/sendMessage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: o?.value, text, parse_mode: 'HTML', disable_web_page_preview: true }) }).then((x) => x.json()).catch(() => ({}));
  return Response.json({ ok: !!r.ok }, { headers: cors });
});
