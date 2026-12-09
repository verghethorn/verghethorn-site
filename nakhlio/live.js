/* Nakhlio live backend (Supabase). Data access only — UI lives in app.js / magaam.js.
   The publishable key is meant to be public; access is enforced by row-level security on the server. */
(function () {
const URL_ = 'https://agabolhotzwytvsbwhmw.supabase.co';
const KEY = 'sb_publishable_0nRVs3oYxFw8merCHgTs0g_a_AXYWLC';
const DEMO = !!window.NAKHLIO_DEMO || /[?&]demo=1/.test(location.search);
if (DEMO || !window.supabase) { window.LIVE = null; return; }
const sb = window.supabase.createClient(URL_, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'nakhlio_auth' } });
const L = { sb, user: null, profile: null, ready: false, listeners: [] };
const ok = (r) => { if (r.error) throw r.error; return r.data; };

L.init = async () => {
  const { data } = await sb.auth.getSession();
  L.user = data.session ? data.session.user : null;
  if (L.user) L.profile = await L.fetchProfile(L.user.id);
  L.ready = true;
  sb.auth.onAuthStateChange((ev, s) => { L.user = s ? s.user : null; if (!s) L.profile = null; });
  return L.profile;
};
/* Sign-in codes are sent by our own server function (through Brevo). If it is not set up yet, Supabase's built-in email is used. */
const FN = URL_ + '/functions/v1/login-code';
const fn = async (body) => { const r = await fetch(FN, { method: 'POST', headers: { 'content-type': 'application/json', apikey: KEY }, body: JSON.stringify(body) }); let j = {}; try { j = await r.json(); } catch (e) {} return j; };
let builtin = false;
L.sendCode = async (email, lang, app) => {
  const j = await fn({ action: 'send', email, lang, app: app || (window.MG_APP ? 'magaam' : 'nakhlio') }).catch(() => ({ error: 'not_configured' }));
  if (j.ok) { builtin = false; return true; }
  if (j.error === 'not_configured') { builtin = true; return sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } }).then(ok); }
  const e = new Error(j.error || 'send_failed'); e.code = j.error; throw e;
};
L.verifyCode = async (email, token) => {
  let r;
  if (!builtin) {
    const j = await fn({ action: 'verify', email, code: token });
    if (!j.token_hash) { const e = new Error(j.error || 'code_bad'); e.code = 'code_bad'; throw e; }
    r = await sb.auth.verifyOtp({ token_hash: j.token_hash, type: 'magiclink' });
  } else {
    r = await sb.auth.verifyOtp({ email, token, type: 'email' });
    if (r.error) r = await sb.auth.verifyOtp({ email, token, type: 'signup' });
  }
  ok(r); L.user = r.data.user; L.profile = await L.fetchProfile(L.user.id); return L.profile;
};
L.fetchProfile = async (id) => ok(await sb.from(L.user && id === L.user.id ? 'profiles' : 'profiles_pub').select('*').eq('id', id).maybeSingle());
L.createProfile = async (f) => { L.profile = ok(await sb.from('profiles').insert(Object.assign({ id: L.user.id }, f)).select().single()); return L.profile; };
L.setBirthYear = async (y) => ok(await sb.from('profile_private').insert({ id: L.user.id, birth_year: y }));
L.updateProfile = async (f) => { L.profile = ok(await sb.from('profiles').update(f).eq('id', L.user.id).select().single()); return L.profile; };
L.signInPw = async (email, password) => { const r = await sb.auth.signInWithPassword({ email, password }); ok(r); L.user = r.data.user; L.profile = await L.fetchProfile(L.user.id); return L.profile; };
L.setPassword = async (password) => { const d = ok(await sb.auth.updateUser({ password, data: { has_pw: true } })); if (d && d.user) L.user = d.user; return true; };
L.hasPw = () => !!(L.user && L.user.user_metadata && L.user.user_metadata.has_pw);
L.signOut = async () => { await sb.auth.signOut(); L.user = null; L.profile = null; };
L.email = () => (L.user && L.user.email) || '';

const b64ToBlob = (d) => { const [h, b] = d.split(','); const bin = atob(b); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type: (h.match(/data:([^;]+)/) || [])[1] || 'image/jpeg' }); };
/* ===== Media standards (v83): one place for every upload on the site =====
   photo: the long side is cut down to the size below, JPEG quality 85%; smaller than MIN_SIDE on the short side is refused.
   video: MP4 / MOV / WebM, up to 50 MB on the server; a bigger video is first made smaller here (1080p up to 6 Mbit/s when it fits, 720p for long videos). */
const STD = {
  avatar: 800, mg_avatar: 800, cover: 1600, photo: 1440, post: 1440, story: 1920, item: 1600, ad: 1600, chat: 2048, m: 1600,
  VIDEO_ON: false, MIN_SIDE: 320, MAX_IN_MB: 25, MAX_MB: 50, SHRINK_MB: 45,
  VIDEO_SEC: { reel: 60, story: 30, post: 60, chat: 180 }
};
L.STD = STD;
const UT = { up: { ru: 'Загрузка', en: 'Uploading', ar: 'جارٍ الرفع' }, shrink: { ru: 'Сжимаем видео', en: 'Making the video smaller', ar: 'نصغّر الفيديو' }, done: { ru: 'Готово', en: 'Done', ar: 'تم' },
  small: { ru: 'Фото слишком маленькое: нужно не меньше 320 пикселей по короткой стороне.', en: 'The photo is too small: at least 320 pixels on the short side.', ar: 'الصورة صغيرة جدًا: 320 بكسل على الأقل للضلع القصير.' },
  bigph: { ru: 'Фото больше 25 МБ. Выберите другое фото.', en: 'The photo is over 25 MB. Pick another one.', ar: 'الصورة أكبر من 25 ميغابايت. اختر صورة أخرى.' },
  bigv: { ru: 'Видео больше 50 МБ, а этот телефон не умеет его сжать. Снимите в 1080p или укоротите видео.', en: 'The video is over 50 MB and this phone cannot shrink it. Film in 1080p or make it shorter.', ar: 'الفيديو أكبر من 50 ميغابايت ولا يمكن تصغيره هنا. صوّر بدقة 1080p أو اجعله أقصر.' },
  novid: { ru: 'Видео пока не принимаем — можно загрузить только фото.', en: 'Videos are not accepted for now — photos only.', ar: 'لا نقبل الفيديو حاليًا — الصور فقط.' },
  longv: { ru: 'Видео слишком длинное. Можно до {n} секунд.', en: 'The video is too long. Up to {n} seconds.', ar: 'الفيديو طويل جدًا. حتى {n} ثانية.' },
  net: { ru: 'Не удалось загрузить. Проверьте интернет и попробуйте ещё раз.', en: 'Upload failed. Check the internet and try again.', ar: 'تعذّر الرفع. تحقّق من الإنترنت وحاول مجددًا.' } };
const ut = (k, n) => { const lg = (window.NK && window.NK.lang) || document.documentElement.lang || 'ru'; const d = UT[k]; return (d[lg] || d.en || d.ru).replace('{n}', n); };
const upBar = { el: null,
  show(label, frac) { let e = this.el; if (!e) { e = this.el = document.createElement('div'); e.className = 'upbar'; e.innerHTML = '<div class="upbar-in"><span class="upbar-t"></span><b class="upbar-p num"></b><i class="upbar-f"><s></s></i></div>'; document.body.appendChild(e); }
    e.classList.remove('bad', 'ok'); e.querySelector('.upbar-t').textContent = label; const p = Math.max(0, Math.min(1, frac || 0)); e.querySelector('.upbar-p').textContent = Math.round(p * 100) + '%'; e.querySelector('.upbar-f s').style.width = (p * 100).toFixed(1) + '%'; },
  done() { const e = this.el; if (!e) return; e.classList.add('ok'); e.querySelector('.upbar-t').textContent = ut('done'); e.querySelector('.upbar-p').textContent = '100%'; e.querySelector('.upbar-f s').style.width = '100%'; setTimeout(() => { if (this.el === e) { e.remove(); this.el = null; } }, 900); },
  fail(msg) { let e = this.el; if (!e) { this.show('', 0); e = this.el; } e.classList.add('bad'); e.querySelector('.upbar-t').textContent = msg; e.querySelector('.upbar-p').textContent = ''; setTimeout(() => { if (this.el === e) { e.remove(); this.el = null; } }, 6000); } };
L.upBar = upBar;
const uErr = (msg) => { upBar.fail(msg); const er = new Error(msg); er.shown = true; return er; };
const loadImg = (blob) => new Promise((res, rej) => { const u = URL.createObjectURL(blob); const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('img')); im.src = u; });
async function fitPhoto(blob, kind) {
  if (blob.size > STD.MAX_IN_MB * 1048576) throw uErr(ut('bigph'));
  if (/gif/.test(blob.type)) return blob;
  let im; try { im = await loadImg(blob); } catch (e) { return blob; }
  if (Math.min(im.width, im.height) < STD.MIN_SIDE) throw uErr(ut('small'));
  const max = STD[kind] || 1600; const k = Math.min(1, max / Math.max(im.width, im.height));
  if (k === 1 && /jpe?g/.test(blob.type) && blob.size < 900 * 1024) return blob;
  const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  return await new Promise(res => c.toBlob(b => res(b || blob), 'image/jpeg', 0.85));
}
const vMeta = (blob) => new Promise((res) => { const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true; v.playsInline = true; v.onloadedmetadata = () => res({ dur: v.duration || 0, w: v.videoWidth, h: v.videoHeight }); v.onerror = () => res({ dur: 0, w: 0, h: 0 }); v.src = URL.createObjectURL(blob); });
/* re-record the video in the browser (takes as long as the video plays): 1080p when the length allows a sharp picture under the server limit, else 720p */
async function shrinkVideo(blob, meta) {
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return null;
  const mime = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } });
  if (!mime) return null;
  const v = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(blob);
  await new Promise(r => { v.onloadeddata = r; v.onerror = r; });
  const dur = meta.dur || v.duration || 60; const vbr = Math.min(6000000, Math.floor((STD.SHRINK_MB - 1) * 8388608 * 0.92 / dur) - 128000); const side = vbr >= 3000000 ? 1920 : 1280; const k = Math.min(1, side / Math.max(meta.w || side, meta.h || side)); const W = Math.round((meta.w || 1280) * k / 2) * 2, H = Math.round((meta.h || 720) * k / 2) * 2;
  const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d'); const st = c.captureStream(30);
  let ac = null; try { const AC = window.AudioContext || window.webkitAudioContext; ac = new AC(); const src = ac.createMediaElementSource(v); const dst = ac.createMediaStreamDestination(); src.connect(dst); dst.stream.getAudioTracks().forEach(t => st.addTrack(t)); await ac.resume(); } catch (e) { ac = null; }
  const rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: Math.max(1200000, vbr), audioBitsPerSecond: 128000 }); const parts = [];
  rec.ondataavailable = (e) => { if (e.data && e.data.size) parts.push(e.data); };
  const stopped = new Promise(r => { rec.onstop = r; });
  let on = true; const draw = () => { if (!on) return; ctx.drawImage(v, 0, 0, W, H); upBar.show(ut('shrink'), (v.currentTime / (meta.dur || v.duration || 1)) * 0.98); (v.requestVideoFrameCallback ? v.requestVideoFrameCallback(draw) : requestAnimationFrame(draw)); };
  try { await v.play(); } catch (e) { try { if (ac) ac.close(); } catch (e2) {} return null; }
  rec.start(1000); draw();
  await new Promise(r => { v.onended = r; });
  on = false; rec.stop(); await stopped; try { if (ac) ac.close(); } catch (e) {}
  const out = new Blob(parts, { type: mime.split(';')[0] });
  return out.size > 0 ? out : null;
}
async function fitVideo(blob, kind) {
  const meta = await vMeta(blob); const lim = STD.VIDEO_SEC[kind] || 180;
  if (meta.dur && meta.dur > lim + 1) throw uErr(ut('longv', lim));
  if (blob.size <= STD.SHRINK_MB * 1048576) return blob;
  upBar.show(ut('shrink'), 0);
  let out = null; try { out = await shrinkVideo(blob, meta); } catch (e) { console.warn(e); }
  if (!out || out.size > STD.MAX_MB * 1048576) throw uErr(ut('bigv'));
  return out;
}
/* upload with a progress bar the person can see */
const putFile = (path, blob, type) => new Promise(async (res, rej) => {
  const { data } = await sb.auth.getSession(); const tok = data && data.session ? data.session.access_token : KEY;
  const x = new XMLHttpRequest(); x.open('POST', URL_ + '/storage/v1/object/media/' + path);
  x.setRequestHeader('Authorization', 'Bearer ' + tok); x.setRequestHeader('apikey', KEY); x.setRequestHeader('x-upsert', 'false'); x.setRequestHeader('cache-control', 'max-age=31536000'); x.setRequestHeader('Content-Type', type);
  x.upload.onprogress = (e) => { if (e.lengthComputable) upBar.show(ut('up'), e.loaded / e.total); };
  x.onload = () => (x.status >= 200 && x.status < 300 ? res() : rej(new Error('upload ' + x.status + ' ' + x.responseText.slice(0, 200))));
  x.onerror = () => rej(new Error('network')); x.send(blob); });
L.upload = async (fileOrData, kind) => {
  let blob = typeof fileOrData === 'string' ? b64ToBlob(fileOrData) : fileOrData;
  let type = (blob.type || '').split(';')[0];
  if (!type && blob.name) type = /\.mov$/i.test(blob.name) ? 'video/quicktime' : /\.(mp4|m4v)$/i.test(blob.name) ? 'video/mp4' : /\.webm$/i.test(blob.name) ? 'video/webm' : /\.(png)$/i.test(blob.name) ? 'image/png' : 'image/jpeg';
  if (type.startsWith('image/') && !/heic/.test(type)) { blob = await fitPhoto(blob, kind); type = (blob.type || type).split(';')[0]; }
  else if (type.startsWith('video/')) { if (!STD.VIDEO_ON) throw uErr(ut('novid')); blob = await fitVideo(blob, kind); type = (blob.type || type).split(';')[0]; }
  if (blob.size > STD.MAX_MB * 1048576) throw uErr(type.startsWith('video') ? ut('bigv') : ut('bigph'));
  const ext = ((type.split('/')[1]) || 'jpg').replace('quicktime', 'mov').replace('jpeg', 'jpg').replace('x-m4a', 'm4a');
  const path = L.user.id + '/' + (kind || 'm') + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.' + ext;
  upBar.show(ut('up'), 0);
  try { await putFile(path, blob, type); } catch (e) { console.warn(e); throw uErr(ut('net')); }
  upBar.done();
  return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
};

/* profiles cache */
const PC = {};
L.prof = async (ids) => { const need = [...new Set(ids.filter(id => id && !PC[id]))]; if (need.length) { const rows = ok(await sb.from('profiles_pub').select('*').in('id', need)); rows.forEach(r => PC[r.id] = r); } sysFix(); return PC; };
L.cached = (id) => { if (id === L.SYS && !PC[id]) { PC[id] = { id }; sysFix(); } return PC[id] || null; };
/* v94: in admin mode everything goes out from the shared system account "Administrator" (logo, no name) */
L.SYS = '0a11d000-0000-4000-8000-00000000a11d';
L.asAdmin = () => false; L.sysLabel = () => 'Administrator';
const sysFix = () => { const p = PC[L.SYS]; if (p) { p.name = p.mg_name = L.sysLabel(); p.photo_url = p.mg_avatar = 'icon-192.png'; p.gender = null; p.about = p.mg_bio = ''; } };
L.isSys = (id) => id === L.SYS;
L.admWait = async () => { const r = await sb.rpc('adm_wait'); return r.error ? 0 : Number(r.data || 0); };
L.meAs = () => (L.asAdmin() ? L.SYS : L.user && L.user.id);
L.people = async () => { const rows = ok(await sb.from('profiles_pub').select('*').order('created_at', { ascending: false }).limit(200)); rows.forEach(r => PC[r.id] = r); return rows; };

/* chats */
L.myChats = async () => {
  const me = L.user.id;
  let q = sb.from('chats').select('*').or(`user1.eq.${me},user2.eq.${me},kind.eq.support`).order('last_at', { ascending: false });
  const rows = ok(await q);
  const mine = rows.filter(c => c.user1 === me || c.user2 === me);
  await L.prof(rows.flatMap(c => [c.user1, c.user2]));
  const last = await Promise.all(rows.map(c => sb.from('messages').select('*').eq('chat_id', c.id).order('created_at', { ascending: false }).limit(1).then(r => (r.data || [])[0] || null)));
  rows.forEach((c, i) => c.last = last[i]);
  return { mine, all: rows };
};
L.supportChat = async (topic) => {
  const me = L.user.id; topic = topic || '';
  let c = ok(await sb.from('chats').select('*').eq('kind', 'support').eq('user1', me).eq('topic', topic).maybeSingle());
  if (!c) c = ok(await sb.from('chats').insert({ kind: 'support', user1: me, user2: null, topic }).select().single());
  return c;
};
L.supportChatFor = async (userId) => {
  let c = ok(await sb.from('chats').select('*').eq('kind', 'support').eq('user1', userId).eq('topic', '').maybeSingle());
  if (!c) c = ok(await sb.from('chats').insert({ kind: 'support', user1: userId, user2: null, topic: '' }).select().single());
  return c;
};
L.dmChat = async (other) => {
  const me = L.user.id;
  const rows = ok(await sb.from('chats').select('*').eq('kind', 'dm').or(`and(user1.eq.${me},user2.eq.${other}),and(user1.eq.${other},user2.eq.${me})`));
  if (rows[0]) return rows[0];
  return ok(await sb.from('chats').insert({ kind: 'dm', user1: me, user2: other }).select().single());
};
L.chat = async (id) => ok(await sb.from('chats').select('*').eq('id', id).maybeSingle());
L.messages = async (chatId) => ok(await sb.from('messages').select('*').eq('chat_id', chatId).order('created_at', { ascending: true }).limit(500));
L.send = async (chatId, body, lang) => L.asAdmin() ? ok(await sb.rpc('adm_send', { p_chat: chatId, p_body: body, p_lang: L.detectLang(body, lang) })) : ok(await sb.from('messages').insert({ chat_id: chatId, sender: L.user.id, body, lang: L.detectLang(body, lang) }).select().single());
L.deleteMessage = async (id) => ok(await sb.from('messages').delete().eq('id', id));
let chan = null;
L.onMessage = (cb) => { L.listeners.push(cb); if (chan) return; chan = sb.channel('msgs').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (p) => L.listeners.forEach(f => { try { f(p.new); } catch (e) {} })).subscribe(); };

/* Magaam: invites, own profile, messenger */
L.inviteInfo = async (code) => { const r = await sb.rpc('invite_info', { code }); return r.error ? null : r.data; };
L.acceptInvite = async (code) => ok(await sb.rpc('accept_invite', { code }));
L.mgPeople = async (q) => { let s = sb.from('profiles_pub').select('*').eq('mg_on', true).eq('banned', false); if (q) { const c = q.replace(/[%_,()@]/g, '').trim(); s = s.or(`mg_name.ilike.%${c}%,name.ilike.%${c}%,mg_handle.ilike.%${c}%` + (/^[a-z0-9]{6,12}$/i.test(c) ? `,invite_code.eq.${c.toLowerCase()}` : '')); } const rows = ok(await s.order('created_at', { ascending: false }).limit(60)); rows.forEach(r => PC[r.id] = r); return rows; };
L.mgInbox = async () => { const rows = ok(await sb.rpc(L.asAdmin() ? 'adm_mg_inbox' : 'mg_inbox')); await L.prof(rows.map(r => r.other)); return rows; };
L.mgChat = async (other) => { if (L.asAdmin()) return ok(await sb.rpc('adm_mg_chat', { other })); const me = L.user.id;
  const rows = ok(await sb.from('mg_chats').select('*').or(`and(user1.eq.${me},user2.eq.${other}),and(user1.eq.${other},user2.eq.${me})`));
  if (rows[0]) return rows[0]; return ok(await sb.from('mg_chats').insert({ user1: me, user2: other }).select().single()); };
L.mgUserChats = async (uid) => { const rows = ok(await sb.from('mg_chats').select('*').or(`user1.eq.${uid},user2.eq.${uid}`).order('last_at', { ascending: false }).limit(100)); await L.prof(rows.flatMap(c => [c.user1, c.user2])); return rows; };
L.mgChatById = async (id) => ok(await sb.from('mg_chats').select('*').eq('id', id).maybeSingle());
L.mgMessages = async (chatId) => { const rows = ok(await sb.from('mg_messages').select('*').eq('chat_id', chatId).order('created_at', { ascending: false }).limit(300)); return rows.reverse(); };
L.mgSend = async (chatId, body, lang, media_url, reply_to, media_kind, media_meta, product_id) => L.asAdmin() ? ok(await sb.rpc('adm_mg_send', { p_chat: chatId, p_body: body || '', p_lang: L.detectLang(body, lang) || '', p_media_url: media_url || null, p_reply_to: reply_to || null, p_media_kind: media_kind || (media_url ? 'image' : null), p_media_meta: media_meta || null, p_product_id: product_id || null })) : ok(await sb.from('mg_messages').insert({ chat_id: chatId, sender: L.user.id, body: body || '', lang: L.detectLang(body, lang) || '', media_url: media_url || null, reply_to: reply_to || null, media_kind: media_kind || (media_url ? 'image' : null), media_meta: media_meta || null, product_id: product_id || null }).select().single());
L.explore = async (n) => { const rows = ok(await sb.from('mg_posts').select(POSTSEL).in('type', ['post', 'reel']).neq('media_type', 'video').eq('hidden', false).order('created_at', { ascending: false }).range(0, (n || 30) - 1)).map(norm); await L.prof(rows.map(r => r.author)); return rows; };
/* verification ("blue check") requests */
L.geoCheck = async (pos) => { const r = await sb.functions.invoke('geo-check', { body: pos || {} }); if (r.error) throw r.error; return r.data; };
L.verifyMine = async () => { const r = await sb.from('verify_requests').select('*').eq('user_id', L.user.id).order('created_at', { ascending: false }).limit(1); return (r.data || [])[0] || null; };
L.verifySubmit = async (blob, app, purpose) => { const path = `${L.user.id}/doc-${Date.now()}.jpg`; ok(await sb.storage.from('verify').upload(path, blob, { contentType: 'image/jpeg', upsert: false }));
  return ok(await sb.from('verify_requests').insert({ user_id: L.user.id, doc_path: path, app: app || 'nakhlio', purpose: purpose || null }).select().single()); };
L.verifyList = async () => { const rows = ok(await sb.from('verify_requests').select('*').eq('status', 'pending').order('created_at').limit(50)); await L.prof(rows.map(r => r.user_id));
  const bp = rows.length ? ((await sb.from('profile_private').select('id,birth_year').in('id', rows.map(r => r.user_id))).data || []) : []; rows.forEach(r => { const b = bp.find(x => x.id === r.user_id); r.byear = b ? b.birth_year : null; }); return rows; };
L.verifyDoc = async (path) => { const r = await sb.storage.from('verify').createSignedUrl(path, 600); return r.data ? r.data.signedUrl : null; };
L.verifyDecide = async (req, approve, note) => {
  // one transaction in the DB: request status + verified flag
  const path = ok(await sb.rpc('verify_decide', { p_id: req.id, p_approve: !!approve, p_note: note || '' }));
  await sb.storage.from('verify').remove([path || req.doc_path]); };
L.mgDelete = async (id) => ok(await sb.from('mg_messages').update({ deleted: true, body: '', media_url: null }).eq('id', id));
L.mgRead = async (chatId) => L.asAdmin() ? sb.rpc('adm_mg_read', { p_chat: chatId }) : sb.from('mg_reads').upsert({ chat_id: chatId, user_id: L.user.id, read_at: new Date().toISOString() });
L.mgOtherRead = async (chatId) => { const r = await sb.from('mg_reads').select('*').eq('chat_id', chatId).neq('user_id', L.user.id).neq('user_id', L.SYS).maybeSingle(); return r.data ? r.data.read_at : null; };
let mgchan = null; L.mgListeners = [];
L.onMg = (cb) => { L.mgListeners.push(cb); if (mgchan) return; mgchan = sb.channel('mgmsg')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'mg_messages' }, (p) => L.mgListeners.forEach(f => { try { f('msg', p.new, p.eventType); } catch (e) {} }))
  .on('postgres_changes', { event: '*', schema: 'public', table: 'mg_reads' }, (p) => L.mgListeners.forEach(f => { try { f('read', p.new, p.eventType); } catch (e) {} })).subscribe(); };
L.mgTyping = (chatId, onTyping) => { const ch = sb.channel('mgt:' + chatId, { config: { broadcast: { self: false } } }); ch.on('broadcast', { event: 't' }, (p) => { if (p.payload && p.payload.u !== L.user.id) onTyping(); }).subscribe();
  let last = 0; return { send: () => { if (Date.now() - last < 2500) return; last = Date.now(); ch.send({ type: 'broadcast', event: 't', payload: { u: L.user.id } }); }, leave: () => sb.removeChannel(ch) }; };

/* Magaam marketplace: shops and products */
const clean = (q) => String(q || '').replace(/[%_,()]/g, '').trim();
L.products = async (o) => { o = o || {}; let s = sb.from('mg_products').select('*');
  if (o.seller) s = s.eq('seller', o.seller).neq('status', 'hidden'); else s = s.eq('status', 'active');
  if (o.cat) s = s.eq('cat', o.cat); if (o.sub) s = s.eq('sub', o.sub); if (o.country) s = s.eq('country', o.country); if (o.city) s = s.eq('city', o.city);
  if (o.q) { const q = clean(o.q); s = s.or(`title.ilike.%${q}%,descr.ilike.%${q}%`); }
  const rows = ok(await s.order('created_at', { ascending: false }).limit(o.n || 40)); await L.prof(rows.map(r => r.seller)); return rows; };
L.product = async (id) => { const p = ok(await sb.from('mg_products').select('*').eq('id', id).maybeSingle()); if (p) await L.prof([p.seller]); return p; };
L.addProduct = async (f) => ok(await sb.from('mg_products').insert(Object.assign({ seller: L.user.id }, f)).select().single());
L.updProduct = async (id, f) => ok(await sb.from('mg_products').update(Object.assign({ updated_at: new Date().toISOString() }, f)).eq('id', id).select().single());
L.delProduct = async (id) => ok(await sb.from('mg_products').delete().eq('id', id));
L.shops = async (o) => { o = o || {}; let s = sb.from('profiles_pub').select('*').eq('shop_on', true).eq('banned', false);
  if (o.cat) s = s.eq('shop_cat', o.cat); if (o.sub) s = s.eq('shop_sub', o.sub); if (o.country) s = s.eq('country', o.country); if (o.city) s = s.eq('city', o.city);
  if (o.q) { const q = clean(o.q).replace(/^@/, ''); s = s.or(`shop_name.ilike.%${q}%,mg_handle.ilike.%${q}%,shop_about.ilike.%${q}%`); }
  const rows = ok(await s.order('created_at', { ascending: false }).limit(o.n || 30)); rows.forEach(r => PC[r.id] = r); return rows; };
L.handleFree = async (h) => { const r = await sb.rpc('handle_free', { h }); if (r.error) throw r.error; return !!r.data; };
L.byHandle = async (h) => { const r = await sb.from('profiles_pub').select('*').eq('mg_handle', String(h).toLowerCase().replace(/^@/, '')).maybeSingle(); if (r.data) PC[r.data.id] = r.data; return r.data; };
L.favIds = async () => { const r = await sb.from('mg_favs').select('product_id'); return new Set((r.data || []).map(x => x.product_id)); };
L.favs = async () => { const ids = [...await L.favIds()]; if (!ids.length) return []; const rows = ok(await sb.from('mg_products').select('*').in('id', ids)); await L.prof(rows.map(r => r.seller)); return rows; };
L.fav = async (id, on) => on ? sb.from('mg_favs').upsert({ user_id: L.user.id, product_id: id }) : sb.from('mg_favs').delete().eq('user_id', L.user.id).eq('product_id', id);
L.openShop = async (f) => L.updateProfile(Object.assign({ shop_on: true, mg_on: true }, f));

/* friends & follows */
L.rel = async () => {
  const me = L.user.id;
  const fr = ok(await sb.from('friend_requests').select('*').or(`from_id.eq.${me},to_id.eq.${me}`));
  const fo = ok(await sb.from('follows').select('*').eq('follower', me));
  const friends = new Set(), out = new Set(), inc = [];
  fr.forEach(r => { const o = r.from_id === me ? r.to_id : r.from_id; if (r.status === 'accepted') friends.add(o); else if (r.status === 'pending') { if (r.from_id === me) out.add(o); else inc.push(r); } });
  const ct = await sb.from('mg_contacts').select('contact').eq('owner', me); const contacts = new Set((ct.data || []).map(x => x.contact)); contacts.forEach(c => friends.add(c));
  const bl = await sb.from('mg_blocks').select('blocked').eq('blocker', me); const blocked = new Set((bl.data || []).map(x => x.blocked));
  L.R = { friends, out, inc, contacts, blocked, follow: new Set(fo.map(x => x.followee)) };
  return L.R;
};
L.follow = async (id, on) => { if (on) ok(await sb.from('follows').insert({ follower: L.user.id, followee: id })); else ok(await sb.from('follows').delete().eq('follower', L.user.id).eq('followee', id)); };
L.myPhone = async () => { const r = await sb.from('mg_phones').select('phone').eq('user_id', L.user.id).maybeSingle(); return r.data ? r.data.phone : ''; };
L.setPhone = async (p) => p ? ok(await sb.from('mg_phones').upsert({ user_id: L.user.id, phone: p })) : ok(await sb.from('mg_phones').delete().eq('user_id', L.user.id));
L.findPhone = async (p) => { const r = await sb.rpc('mg_find_phone', { p }); if (r.error) throw r.error; const row = (r.data || [])[0] || null; if (row) PC[row.id] = Object.assign(PC[row.id] || {}, { id: row.id, mg_name: row.name, name: row.name, mg_avatar: row.avatar, mg_on: true }); return row; };
L.addContact = async (id) => ok(await sb.from('mg_contacts').upsert({ owner: L.user.id, contact: id }));
L.removeContact = async (id) => ok(await sb.from('mg_contacts').delete().eq('owner', L.user.id).eq('contact', id));
L.block = async (id, on) => on ? ok(await sb.from('mg_blocks').upsert({ blocker: L.user.id, blocked: id })) : ok(await sb.from('mg_blocks').delete().eq('blocker', L.user.id).eq('blocked', id));
L.friendRequest = async (id) => ok(await sb.from('friend_requests').insert({ from_id: L.user.id, to_id: id }));
L.answerRequest = async (reqId, accept) => ok(await sb.from('friend_requests').update({ status: accept ? 'accepted' : 'declined' }).eq('id', reqId));
L.counts = async (id) => {
  const c = (q) => q.then(r => r.count || 0);
  const [posts, followers, following] = await Promise.all([
    c(sb.from('mg_posts').select('id', { count: 'exact', head: true }).eq('author', id).eq('type', 'post')),
    c(sb.from('follows').select('follower', { count: 'exact', head: true }).eq('followee', id)),
    c(sb.from('follows').select('followee', { count: 'exact', head: true }).eq('follower', id))]);
  return [posts, followers, following];
};

/* Magaam */
const POSTSEL = '*, mg_likes(user_id), mg_comments(count)';
const norm = (p) => { const me = L.user && L.user.id; return Object.assign(p, { likes: (p.mg_likes || []).length, liked: (p.mg_likes || []).some(x => x.user_id === me), ncm: ((p.mg_comments || [])[0] || {}).count || 0 }); };
L.posts = async (type, author) => { if (type === 'story') return [];
  let q = sb.from('mg_posts').select(POSTSEL); q = type === 'grid' ? q.in('type', ['post', 'reel']) : q.eq('type', type || 'post'); q = q.neq('media_type', 'video').order('created_at', { ascending: false }).limit(60);
  if (author) q = q.eq('author', author);
  if (type === 'story') q = q.gte('created_at', new Date(Date.now() - 864e5).toISOString());
  const rows = ok(await q).map(norm); await L.prof(rows.map(r => r.author)); return rows;
};
/* followers (which = 'in') or following ('out') of a person: ids, with profiles loaded */
L.followList = async (id, which) => { const rows = ok(await sb.from('follows').select('follower,followee').eq(which === 'in' ? 'followee' : 'follower', id).limit(500)); const ids = rows.map(r => which === 'in' ? r.follower : r.followee); await L.prof(ids); return ids; };
L.post = async (id) => { const p = ok(await sb.from('mg_posts').select(POSTSEL).eq('id', id).maybeSingle()); if (!p || p.media_type === 'video') return null; norm(p);
  p.comments = ok(await sb.from('mg_comments').select('*').eq('post_id', id).order('created_at')); await L.prof([p.author].concat(p.comments.map(c => c.author))); return p; };
L.createPost = async (f) => ok(await sb.from('mg_posts').insert(Object.assign({ author: L.user.id }, f)).select().single());
L.like = async (id, on) => { if (on) await sb.from('mg_likes').insert({ post_id: id, user_id: L.user.id }); else await sb.from('mg_likes').delete().eq('post_id', id).eq('user_id', L.user.id); };
L.comment = async (id, body, lang) => ok(await sb.from('mg_comments').insert({ post_id: id, author: L.user.id, body, lang: L.detectLang(body, lang) }).select().single());
L.report = async (type, id, reason, extra) => ok(await sb.from('reports').insert(Object.assign({ reporter: L.user.id, target_type: type, target_id: String(id), reason: reason || '' }, extra || {})));

/* admin */
L.reports = async () => { const rows = ok(await sb.from('reports').select('*').order('status', { ascending: false }).order('created_at', { ascending: false }).limit(100)); await L.prof(rows.map(r => r.reporter).concat(rows.map(r => r.target_author), rows.filter(r => r.target_type === 'user').map(r => r.target_id))); return rows; };
L.stats = async () => ok(await sb.rpc('admin_stats'));
L.usage = async () => ok(await sb.rpc('admin_usage'));
L.searchUsers = async (q, f, n) => { let s = sb.from('profiles').select('*', { count: 'exact' });
  const qq = String(q || '').replace(/[%_,()*\\"]/g, '').trim(); if (qq) s = s.or(['name', 'mg_name', 'mg_handle', 'invite_code'].map(c => c + '.ilike.%' + qq + '%').join(','));
  if (f === 'admins') s = s.eq('is_admin', true); else if (f === 'banned') s = s.eq('banned', true); else if (f === 'verified') s = s.eq('verified', true); else if (f === 'mg') s = s.eq('mg_on', true); else if (f === 'new7') s = s.gte('created_at', new Date(Date.now() - 7 * 864e5).toISOString());
  const r = await s.order('created_at', { ascending: false }).range(0, (n || 50) - 1); if (r.error) throw r.error; r.data.forEach(p => PC[p.id] = p); return { rows: r.data, count: r.count || 0 }; };
L.userDms = async (uid) => { const rows = ok(await sb.from('chats').select('*').eq('kind', 'dm').or(`user1.eq.${uid},user2.eq.${uid}`).order('last_at', { ascending: false }).limit(100)); await L.prof(rows.flatMap(c => [c.user1, c.user2]));
  const last = await Promise.all(rows.map(c => sb.from('messages').select('*').eq('chat_id', c.id).order('created_at', { ascending: false }).limit(1).then(r => (r.data || [])[0] || null))); rows.forEach((c, i) => c.last = last[i]); return rows; };
L.closeReport = async (id) => ok(await sb.from('reports').update({ status: 'done' }).eq('id', id));
L.hidePost = async (id, hidden) => ok(await sb.from('mg_posts').update({ hidden }).eq('id', id));
L.deletePost = async (id) => ok(await sb.from('mg_posts').delete().eq('id', id));
L.deleteComment = async (id) => ok(await sb.from('mg_comments').delete().eq('id', id));
L.setFlag = async (uid, f) => { const r = ok(await sb.from('profiles').update(f).eq('id', uid).select().single()); PC[uid] = r; return r; };
L.warn = async (uid, text, lang) => { const c = await L.supportChatFor(uid); return L.send(c.id, text, lang); };

/* translation (MyMemory, free) */
const TC = (() => { try { return JSON.parse(localStorage.getItem('nakhlio_tr') || '{}'); } catch (e) { return {}; } })();
L.translate = async (text, from, to) => {
  if (!text || !from || !to || from === to) return null;
  const k = from + '|' + to + '|' + text; if (TC[k]) return TC[k];
  try { const tok = ((await sb.auth.getSession()).data.session || {}).access_token; const r = await fetch(URL_ + '/functions/v1/translate', { method: 'POST', headers: Object.assign({ 'content-type': 'application/json', apikey: KEY }, tok ? { authorization: 'Bearer ' + tok } : {}), body: JSON.stringify({ text, from, to }) });
    const j = await r.json(); if (j && j.text) { TC[k] = j.text; try { localStorage.setItem('nakhlio_tr', JSON.stringify(TC)); } catch (e) {} return j.text; } } catch (e) {}
  try {
    const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text.slice(0, 480)) + '&langpair=' + from + '|' + to);
    const j = await r.json(); const out = j && j.responseData && j.responseData.translatedText;
    if (out && j.responseStatus === 200) { TC[k] = out; try { localStorage.setItem('nakhlio_tr', JSON.stringify(TC)); } catch (e) {} return out; }
  } catch (e) {}
  return null;
};

/* community: Majlis/family, classifieds, parcels, rooms, events */
L.byName = (n) => Object.values(PC).find(p => p.name === n) || null;
L.forum = async () => { const rows = ok(await sb.from('forum_posts').select('*').order('created_at', { ascending: false }).limit(500)); await L.prof(rows.map(r => r.author)); return rows; };
L.forumPost = async (topic, kind, body, lang) => ok(await sb.from('forum_posts').insert({ author: L.user.id, topic, kind, body, lang: L.detectLang(body, lang) }).select().single());
L.items = async () => { const rows = ok(await sb.from('items').select('*').order('created_at', { ascending: false }).limit(300)); await L.prof(rows.map(r => r.author)); return rows; };
L.detectLang = (text, fb) => { const t = String(text || ''); const n = (re) => (t.match(re) || []).length;
  const cyr = n(/[\u0400-\u04FF]/g), arab = n(/[\u0600-\u06FF]/g), beng = n(/[\u0980-\u09FF]/g), deva = n(/[\u0900-\u097F]/g), lat = n(/[A-Za-z\u00C0-\u024F]/g);
  const top = Math.max(cyr, arab, beng, deva, lat); if (!top) return fb || '';
  if (top === cyr) return 'ru'; if (top === beng) return 'bn'; if (top === deva) return 'hi';
  if (top === arab) { if (n(/[\u0679\u0688\u0691\u06BA\u06BE\u06C1\u06D2]/g)) return 'ur'; if (n(/[\u067E\u0686\u0698\u06AF\u06CC\u06A9]/g) && !n(/[\u0629\u0649]/g)) return 'fa'; return 'ar'; }
  if (n(/[\u011F\u0131\u015F\u0130]/g)) return 'tr'; if (n(/[\u00E0\u00E2\u00E7\u00E8\u00E9\u00EA\u00EB\u00EE\u00EF\u00F4\u00F9\u00FB\u0153]/g)) return 'fr';
  return ['en', 'fr', 'tr', 'id', 'ms'].includes(fb) ? fb : 'en'; };
L.addItem = async (f) => ok(await sb.from('items').insert(Object.assign({ author: L.user.id }, f, f.title || f.descr ? { lang: L.detectLang((f.title || '') + ' ' + (f.descr || ''), f.lang) } : {})).select().single());
L.delItem = async (id) => ok(await sb.from('items').delete().eq('id', id));
L.delForum = async (id) => ok(await sb.from('forum_posts').delete().eq('id', id));
L.comments = async (prefix) => { const rows = ok(await sb.from('comments').select('*').like('target', prefix + '%').order('created_at').limit(2000)); await L.prof(rows.map(r => r.author)); return rows; };
L.addComment = async (target, body, lang, to_name, as_admin) => as_admin ? ok(await sb.rpc('adm_comment', { p_target: target, p_body: body, p_lang: L.detectLang(body, lang), p_to_name: to_name || '' })) : ok(await sb.from('comments').insert({ target, author: L.user.id, body, lang: L.detectLang(body, lang), to_name: to_name || '', as_admin: !!as_admin }).select().single());
L.delComment2 = async (id) => ok(await sb.from('comments').delete().eq('id', id));
L.badgeStats = async (uids) => ok(await sb.rpc('badge_stats', { uids }));
L.reviews = async (seller) => { const rows = ok(await sb.from('reviews').select('*').eq('seller', seller).order('created_at', { ascending: false }).limit(200)); await L.prof(rows.map(r => r.author)); return rows; };
L.saveReview = async (seller, stars, body, lang) => ok(await sb.from('reviews').upsert({ seller, author: L.user.id, stars, body: body || null, lang: lang || null }, { onConflict: 'seller,author' }));
L.delReview = async (id) => ok(await sb.from('reviews').delete().eq('id', id));
L.badgeOff = async (uid, badge, off) => ok(await sb.rpc('badge_off', { uid, badge, off }));
L.helpful = async () => ok(await sb.from('helpful').select('*').limit(5000));
L.setHelpful = async (target, on) => { if (on) await sb.from('helpful').insert({ target, user_id: L.user.id }); else await sb.from('helpful').delete().eq('target', target).eq('user_id', L.user.id); };
L.roomMsgs = async (space) => { const rows = ok(await sb.from('room_messages').select('*').like('room', space + ':%').order('created_at').limit(2000)); await L.prof(rows.map(r => r.author)); return rows; };
L.roomSend = async (room, body, lang, to_name, as_admin) => as_admin ? ok(await sb.rpc('adm_room', { p_room: room, p_body: body, p_lang: L.detectLang(body, lang), p_to_name: to_name || '' })) : ok(await sb.from('room_messages').insert({ room, author: L.user.id, body, lang: L.detectLang(body, lang), to_name: to_name || '', as_admin: !!as_admin }).select().single());
L.delRoomMsg = async (id) => ok(await sb.from('room_messages').delete().eq('id', id));
L.events = async () => { const rows = ok(await sb.from('events').select('*, event_going(user_id)').order('created_at', { ascending: false }).limit(200)); await L.prof(rows.map(r => r.author)); return rows; };
L.addEvent = async (f) => ok(await sb.from('events').insert(Object.assign({ author: L.user.id }, f)).select().single());
L.delEvent = async (id) => ok(await sb.from('events').delete().eq('id', id));
L.going = async (id, on) => { if (on) await sb.from('event_going').insert({ event_id: id, user_id: L.user.id }); else await sb.from('event_going').delete().eq('event_id', id).eq('user_id', L.user.id); };
L.itemChat = async (itemId, other) => {
  const me = L.user.id;
  const rows = ok(await sb.from('chats').select('*').eq('kind', 'dm').or(`and(user1.eq.${me},user2.eq.${other}),and(user1.eq.${other},user2.eq.${me})`));
  if (rows[0]) return rows[0];
  return ok(await sb.from('chats').insert({ kind: 'dm', user1: me, user2: other, topic: 'item:' + itemId }).select().single());
};
let rchan = null; L.roomListeners = [];
L.onRoom = (cb) => { L.roomListeners.push(cb); if (rchan) return; rchan = sb.channel('rooms').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'room_messages' }, (p) => L.roomListeners.forEach(f => { try { f(p.new); } catch (e) {} })).subscribe(); };

/* v94: in admin mode nothing may be posted from the admin's personal account (only from "Administrator") */
['createPost', 'comment', 'forumPost', 'addItem', 'saveReview', 'addEvent'].forEach(k => { const f = L[k]; if (typeof f === 'function') L[k] = function () { if (L.asAdmin()) return Promise.reject(new Error('admin_mode')); return f.apply(this, arguments); }; });
window.LIVE = L;
})();

