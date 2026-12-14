// HermesExpo International: logo intro, full-screen slider (a card grows into the new background, as on VERGHÉTHORN),
// direction pages, and the request form that goes straight to the CRM (site-request → a request «С сайта»).
import { sfx, isMuted, setMuted, unlock } from './sfx.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const cfg = JSON.parse($('#he-cfg').textContent);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const start = () => requestAnimationFrame(() => html.classList.add('sl-on'));

/* intro: the logo assembles itself once per visit (home only) */
if ($('.intro')) {
  let seen = false; try { seen = sessionStorage.getItem('he-in') === '1'; sessionStorage.setItem('he-in', '1'); } catch {}
  if (seen || still) { html.classList.add('seen', 'in'); start(); } else { setTimeout(() => html.classList.add('in'), 1500); setTimeout(start, 1650); }
} else start();

/* header */
const hd = $('[data-hd]'), burger = $('.burger', hd);
const solid = () => hd.classList.toggle('solid', scrollY > 60);
addEventListener('scroll', solid, { passive: true }); solid();
const setMenu = on => { hd.classList.toggle('open', on); burger.setAttribute('aria-expanded', String(on)); html.style.overflow = on ? 'hidden' : ''; };
burger.addEventListener('click', () => { setMenu(!hd.classList.contains('open')); sfx('tick'); });
$$('.nav a', hd).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && hd.classList.contains('open')) { setMenu(false); burger.focus(); } });

/* sound */
const sndBtn = $('[data-sound]');
const paintSnd = () => { const m = isMuted(); sndBtn.setAttribute('aria-pressed', String(!m)); sndBtn.setAttribute('aria-label', m ? sndBtn.dataset.off : sndBtn.dataset.on); };
paintSnd(); sndBtn.addEventListener('click', () => { setMuted(!isMuted()); paintSnd(); sfx('chime'); });
addEventListener('pointerdown', unlock, { once: true, passive: true });
$$('.sl-pill, .dg a, .sub a').forEach(a => a.addEventListener('pointerenter', () => sfx('soft')));

/* slider (home) */
const sl = $('[data-sl]');
if (sl) {
  const N = cfg.s.length;
  const phone = () => innerWidth < 640 && innerHeight > innerWidth;
  const px = () => innerWidth * devicePixelRatio;
  const big = id => `${cfg.base}/img/${id}-${phone() ? 'm' : px() > 2600 ? 3840 : px() > 1300 ? 2560 : 1280}.webp`;
  const card = id => `${cfg.base}/img/${id}-card.webp`;
  const bg = $('[data-bg]'), txt = $('[data-text]'), cards = $$('[data-card]'), num = $('[data-num]'), prog = $('[data-prog]');
  let cur = 0, busy = false, timer = 0;
  sl.addEventListener('scroll', () => { if (sl.scrollLeft) sl.scrollLeft = 0; });
  cfg.s.forEach((s, i) => setTimeout(() => { const im = new Image(); im.src = big(s.id); }, 1200 + i * 350));
  const order = () => cards.forEach((li, i) => { li.style.order = (i - cur - 1 + N) % N; li.classList.toggle('cur', i === cur); });
  const flip = fn => {
    const before = cards.map(li => li.getBoundingClientRect()); fn();
    if (still) return;
    const step = (cards.find(li => !li.classList.contains('cur'))?.getBoundingClientRect().width || 200) * 1.6;
    cards.forEach((li, i) => {
      if (li.classList.contains('cur')) return;
      const a = before[i], b = li.getBoundingClientRect(), dx = a.left - b.left;
      if (!a.width || Math.abs(dx) > step) { li.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 350, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }); return; }
      if (dx) li.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.7,0,.2,1)' });
    });
  };
  const paintMeta = () => { sl.dataset.cur = cfg.s[cur].id; num.textContent = String(cur + 1).padStart(2, '0'); prog.style.transform = `scaleX(${(cur + 1) / N})`; };
  const setText = s => {
    $('[data-k]', txt).textContent = s.k;
    $('[data-title]', txt).replaceChildren(...s.t.map(x => { const ln = document.createElement('span'), b = document.createElement('b'); ln.className = 'tl'; b.textContent = x; ln.append(b); return ln; }));
    $('[data-p]', txt).textContent = s.p;
    $('[data-href]', txt).href = s.href; $('[data-btn]', txt).textContent = s.btn;
    $('[data-req]', txt).dataset.req = s.dir || '';
  };
  const textSwap = s => { if (still) return setText(s); txt.classList.add('out'); setTimeout(() => { setText(s); txt.classList.remove('out'); txt.classList.add('pre'); void txt.offsetWidth; txt.classList.remove('pre'); }, 520); };
  // one quiet sound per direction (falls back to a whoosh)
  const SND = { hero: 'whoosh', oilgas: 'pump', industry: 'lathe', plants: 'clank', machinery: 'engine', mining: 'engine', energy: 'hum', rail: 'rails', hotel: 'bell', furniture: 'knock', social: 'warm', urban: 'birds', materials: 'clink', street: 'chime', water: 'wave', schools: 'warm', medical: 'soft', gov: 'bell', attractions: 'confetti', modular: 'knock', food: 'clank' };
  const go = (n, user = false) => {
    n = (n + N) % N; if (n === cur || busy) return;
    busy = true; if (user) restart();
    const s = cfg.s[n], li = cards[n], sr = sl.getBoundingClientRect();
    let r = li.getBoundingClientRect(); if (!r.width || r.left > innerWidth) r = { left: innerWidth - 40, top: sr.top + sr.height * .5, width: 40, height: 60 };
    const fly = document.createElement('div'); fly.className = 'sl-fly';
    fly.style.cssText = `left:${r.left - sr.left}px;top:${r.top - sr.top}px;width:${r.width}px;height:${r.height}px;background-image:url('${big(s.id)}'),url('${card(s.id)}')`;
    sl.insertBefore(fly, $('.sl-shade'));
    sfx(SND[s.dir || 'hero'] || 'whoosh');
    requestAnimationFrame(() => requestAnimationFrame(() => fly.classList.add('go')));
    cur = n; textSwap(s); flip(order); paintMeta();
    autoScroll = Date.now() + 1200; strip.scrollTo({ left: 0, behavior: still ? 'auto' : 'smooth' });
    setTimeout(() => {
      const b = document.createElement('div'); b.className = 'sl-b on'; b.style.backgroundImage = `url('${big(s.id)}'),url('${card(s.id)}')`;
      bg.append(b); [...bg.children].slice(0, -1).forEach(x => x.remove()); fly.remove(); busy = false;
    }, still ? 30 : 1150);
  };
  $('[data-next]').addEventListener('click', () => go(cur + 1, true));
  $('[data-prev]').addEventListener('click', () => go(cur - 1, true));
  cards.forEach((li, i) => $('button', li).addEventListener('click', () => go(i, true)));
  addEventListener('keydown', e => { if (e.target.closest('input,textarea,select')) return; if (e.key === 'ArrowRight') go(cur + 1, true); if (e.key === 'ArrowLeft') go(cur - 1, true); });
  // полоса карточек листается сама по себе: свайп по ней не переключает слайд
  const strip = $('[data-cards]'); let touchedAt = 0;
  const mark = () => { touchedAt = Date.now(); };
  ['touchstart', 'wheel', 'pointerdown'].forEach(ev => strip.addEventListener(ev, mark, { passive: true }));
  strip.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = strip.scrollWidth - strip.clientWidth; if (max <= 0) return;
    if ((e.deltaY > 0 && strip.scrollLeft >= max - 1) || (e.deltaY < 0 && strip.scrollLeft <= 0)) return;
    e.preventDefault(); strip.scrollLeft += e.deltaY;
  }, { passive: false });
  // перетаскивание мышью; если тянули — клик по карточке не срабатывает
  let dragX = null, dragL = 0, dragged = false;
  strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; dragX = e.clientX; dragL = strip.scrollLeft; dragged = false; });
  addEventListener('pointermove', e => { if (dragX === null) return; const dx = e.clientX - dragX; if (!dragged && Math.abs(dx) > 6) { dragged = true; strip.classList.add('drag'); } if (dragged) strip.scrollLeft = dragL - dx; });
  addEventListener('pointerup', () => { if (dragX === null) return; dragX = null; if (dragged) setTimeout(() => strip.classList.remove('drag'), 0); });
  // щелчок на каждую пройденную карточку, только когда листает человек
  let lastIdx = 0, lastTick = 0, autoScroll = 0;
  strip.addEventListener('scroll', () => {
    const li = cards.find(x => !x.classList.contains('cur')); if (!li) return;
    const w = li.getBoundingClientRect().width + parseFloat(getComputedStyle(strip).columnGap || '0');
    const idx = Math.round(strip.scrollLeft / (w || 1));
    if (idx === lastIdx) return; lastIdx = idx;
    if (Date.now() < autoScroll || Date.now() - touchedAt > 3000) return;
    const t = performance.now(); if (t - lastTick < 40) return; lastTick = t;
    sfx('detent');
  }, { passive: true });
  strip.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
  let x0 = null; sl.addEventListener('touchstart', e => { x0 = e.target.closest('[data-cards]') ? null : e.touches[0].clientX; }, { passive: true });
  sl.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1), true); x0 = null; }, { passive: true });
  let inView = true, hover = false;
  new IntersectionObserver(es => { inView = es[0].isIntersecting; }, { threshold: .4 }).observe(sl);
  $('[data-cards]').addEventListener('pointerenter', () => { hover = true; }); $('[data-cards]').addEventListener('pointerleave', () => { hover = false; });
  function restart() { clearInterval(timer); if (!still) timer = setInterval(() => { if (inView && !hover && !document.hidden && Date.now() - touchedAt > 12000) go(cur + 1); }, 7000); }
  order(); paintMeta(); restart();
}

/* any “Send a request” picks its direction (and sub-category) and goes to the form */
const dir = $('#f-dir'), msg = $('#f-msg');
$$('[data-req]').forEach(a => a.addEventListener('click', e => {
  if (!$('#contact')) return; // pages without the form: the link opens the request page
  const id = a.dataset.req; if (id) { const o = $(`option[data-id="${id}"]`, dir); if (o) o.selected = true; }
  if (a.dataset.sub && !msg.value.trim()) msg.value = `${a.dataset.sub}: `;
  e.preventDefault(); setMenu(false);
  $('#contact').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); setTimeout(() => $('#f-name').focus({ preventScroll: true }), still ? 0 : 700);
}));

/* language switcher: remember the choice, close on outside click or Esc */
const lsw = $('.lsw');
if (lsw) {
  $$('a[data-lang]', lsw).forEach(a => a.addEventListener('click', () => { try { localStorage.setItem('he-lang', a.dataset.lang); } catch {} }));
  document.addEventListener('click', e => { if (lsw.open && !lsw.contains(e.target)) lsw.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && lsw.open) { lsw.open = false; $('summary', lsw).focus(); } });
}

/* request → CRM */
const ENDPOINT = 'https://kcbmprmmyuocwuscrdyg.supabase.co/functions/v1/site-request';
const f = $('[data-form]');
if (f) {
const F = cfg.f, status = $('.status', f), t0 = Date.now();
const VIA_AUTO = { email: 'email', phone: 'tel', whatsapp: 'tel', telegram: 'off', wechat: 'off' };
$('#f-via').addEventListener('change', e => { $('#f-value').setAttribute('autocomplete', VIA_AUTO[e.target.value] || 'off'); $('#f-value').type = e.target.value === 'email' ? 'email' : 'text'; });
const chk = el => { const b = el.closest('.f'), er = $('.err', b); const m = el.value.trim() ? '' : el.id === 'f-value' ? F.needV : F.need; b.classList.toggle('bad', !!m); if (er) er.textContent = m; return !m; };
$$('[required]', f).forEach(el => { el.addEventListener('blur', () => chk(el)); el.addEventListener('input', () => { if (el.closest('.f').classList.contains('bad')) chk(el); }); });
f.addEventListener('submit', async e => {
  e.preventDefault();
  const bad = $$('[required]', f).filter(el => !chk(el)); if (bad.length) { bad[0].focus(); return; }
  const btn = $('button[type=submit]', f); btn.disabled = true; status.className = 'status'; status.textContent = F.sending;
  const v = n => (f.elements[n]?.value || '').trim();
  const [country, city] = v('country').split(/,\s*/);
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({
      lang: cfg.lang, category: v('category') || 'other', answers: {}, comment: [dir.selectedOptions[0]?.textContent || '', v('comment')].filter(Boolean).join(': '),
      name: v('name'), company: v('company'), country: country || '', city: city || '', contact: { [v('via')]: v('value') }, website: v('website'), elapsed: Date.now() - t0 }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) { status.textContent = j.error === 'rate' ? F.rate : F.err; btn.disabled = false; return; }
    sfx('chime'); f.reset(); status.className = 'status ok'; status.textContent = j.number ? F.ok.replace('{n}', j.number) : F.ok0; btn.disabled = false;
  } catch { status.textContent = F.err; btn.disabled = false; }
});
}
