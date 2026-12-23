// VERGHÉTHORN home: a full-screen slider. The next card grows from its place to the whole screen and becomes the new
// background; the title slides out and the new one slides in; the cards move along. Every slide has its own sound.
import { sfx, music, isMuted, setMuted, unlock } from './sfx.js';
import './lang.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const cfg = JSON.parse($('#sl-cfg').textContent);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const N = cfg.s.length;
const phone = () => innerWidth < 640 && innerHeight > innerWidth;
const px = () => innerWidth * devicePixelRatio;
const big = id => `/media/s/${id}-${phone() ? 'm' : px() > 2600 ? 3840 : px() > 1300 ? 2560 : 1280}.webp?v=${cfg.v}`;
const card = id => `/media/s/${id}-card.webp?v=${cfg.v}`;

/* sound */
const sndBtn = $('[data-sound]');
const paintSnd = () => { const m = isMuted(); sndBtn.setAttribute('aria-pressed', String(!m)); sndBtn.setAttribute('aria-label', m ? sndBtn.dataset.off : sndBtn.dataset.on); };
paintSnd(); sndBtn.addEventListener('click', () => { setMuted(!isMuted()); paintSnd(); sfx('chime'); });
addEventListener('pointerdown', unlock, { once: true, passive: true });
$$('[data-snd]').forEach(a => { a.addEventListener('pointerenter', () => sfx('soft')); a.addEventListener('click', () => sfx('pop')); });

const sl = $('[data-sl]'), bg = $('[data-bg]'), txt = $('[data-text]');
const track = $('[data-cards]'), cards = $$('[data-card]'), num = $('[data-num]'), prog = $('[data-prog]');
let cur = 0, busy = false, timer = 0;
// a focused card at the edge must never scroll the slider sideways
sl.addEventListener('scroll', () => { if (sl.scrollLeft) sl.scrollLeft = 0; });

/* live 3D scenes: they come alive over the still picture of the same slide */
const LIVE = ['web', 'apps'], live = $('[data-live]'), inBtn = $('[data-in]'), outBtn = $('[data-out]');
const can = !still && !navigator.connection?.saveData && (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
let stage = null, stageP = null, liveId = null, introT = 0, ticks = 0;
const getStage = () => (stageP ||= import('./scenes.js').then(m => m.createStage(live, cfg)).then(s => (stage = s)).catch(() => null));
const paintLive = () => { inBtn.hidden = !can || !LIVE.includes(cfg.s[cur].id); };
const inside = on => { clearTimeout(introT); sl.classList.remove('intro'); sl.classList.toggle('inside', on); outBtn.hidden = !on; stage?.open(on); if (on) outBtn.focus({ preventScroll: true }); else if (liveId) inBtn.focus({ preventScroll: true }); };
const liveOff = () => { if (!liveId) return; liveId = null; clearTimeout(introT); live.classList.remove('on'); sl.classList.remove('intro', 'inside', 'alive'); outBtn.hidden = true; stage?.stop(); stage?.open(false); };
const liveOn = async (id, user) => {
  if (!can || !LIVE.includes(id)) return;
  const st = await getStage(); if (!st || cfg.s[cur].id !== id) return;
  liveId = id; await st.show(id); if (liveId !== id) return; live.classList.add('on'); sl.classList.add('alive'); if (inView) music(st.music); else st.pause(true);
  // a pressed card opens like a film: the scene takes the whole screen first, then the text comes back
  if (user) { sl.classList.add('intro'); st.open(true); introT = setTimeout(() => { sl.classList.remove('intro'); if (!sl.classList.contains('inside')) st.open(false); }, 4200); }
};
inBtn.addEventListener('click', () => { restart(); inside(true); }); outBtn.addEventListener('click', () => { restart(); inside(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && sl.classList.contains('inside')) inside(false); });
sl.addEventListener('pointermove', e => { if (liveId) stage?.move(e); }, { passive: true });
sl.addEventListener('pointerleave', () => stage?.leave());
sl.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(() => stage?.leave(), 400); });
live.addEventListener('click', e => { if (liveId) { restart(); stage?.tap(e); } });
document.addEventListener('visibilitychange', () => { if (!liveId) return; stage?.pause(document.hidden || !inView); music(document.hidden || !inView ? null : stage?.music); });
if (can) addEventListener('load', () => setTimeout(() => getStage().then(async s => { if (s) { await s.warm('web'); await s.warm('apps'); } }), 1800));

/* preload the big pictures in order, so every opening is sharp */
cfg.s.forEach((s, i) => setTimeout(() => { const im = new Image(); im.src = big(s.id); }, 600 + i * 350));

const order = () => cards.forEach((li, i) => { li.style.order = (i - cur - 1 + N) % N; li.classList.toggle('cur', i === cur); });
// Cards shift by one place; a card that appears at the end (or would jump across the row) only fades in — nothing flies across the screen.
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
const paintMeta = () => { num.textContent = String(cur + 1).padStart(2, '0'); prog.style.transform = `scaleX(${(cur + 1) / N})`; sl.dataset.cur = cfg.s[cur].id; };

const setText = s => {
  $('[data-k]', txt).textContent = s.k;
  $('[data-title]', txt).replaceChildren(...s.t.map(x => { const ln = document.createElement('span'), b = document.createElement('b'); ln.className = 'tl'; b.textContent = x; ln.append(b); return ln; }));
  $('[data-p]', txt).textContent = s.p;
  $('[data-href]', txt).href = s.href;
};
const textSwap = s => new Promise(res => {
  if (still) { setText(s); return res(); }
  txt.classList.add('out');
  setTimeout(() => { setText(s); txt.classList.remove('out'); txt.classList.add('pre'); void txt.offsetWidth; txt.classList.remove('pre'); res(); }, 520);
});

const go = (n, user = false) => {
  n = (n + N) % N; if (n === cur || busy) return;
  busy = true; if (user) restart();
  const s = cfg.s[n], li = cards[n], sr = sl.getBoundingClientRect();
  let r = li.getBoundingClientRect(); if (!r.width || r.left > innerWidth) r = { left: innerWidth - 40, top: sr.top + sr.height * .5, width: 40, height: 60 };
  const fly = document.createElement('div'); fly.className = 'sl-fly';
  fly.style.cssText = `left:${r.left - sr.left}px;top:${r.top - sr.top}px;width:${r.width}px;height:${r.height}px;background-image:url('${big(s.id)}'),url('${card(s.id)}')`;
  sl.insertBefore(fly, $('.sl-shade'));
  sfx(LIVE.includes(s.id) && can ? 'swell' : cfg.snd[n] || 'whoosh'); music(null); clearTimeout(introT); sl.classList.remove('intro', 'inside'); outBtn.hidden = true;
  requestAnimationFrame(() => requestAnimationFrame(() => { fly.classList.add('go'); }));
  cur = n; ticks = 0; paintLive(); if (user && can && LIVE.includes(s.id)) sl.classList.add('intro'); textSwap(s); flip(order); paintMeta();
  if (track.scrollLeft) track.scrollTo({ left: 0, behavior: still ? 'auto' : 'smooth' });
  setTimeout(() => {
    const b = document.createElement('div'); b.className = 'sl-b on'; b.style.backgroundImage = `url('${big(s.id)}'),url('${card(s.id)}')`;
    bg.append(b); [...bg.children].slice(0, -1).forEach(x => x.remove()); liveOff(); if (user && can && LIVE.includes(s.id)) sl.classList.add('intro'); liveOn(s.id, user).finally(() => { if (!liveId) sl.classList.remove('intro'); }); fly.remove(); busy = false;
  }, still ? 30 : 1150);
};

/* controls: arrows, cards, keys, swipe, menu anchors; autoplay */
$('[data-next]').addEventListener('click', () => go(cur + 1, true));
$('[data-prev]').addEventListener('click', () => go(cur - 1, true));
cards.forEach((li, i) => $('button', li).addEventListener('click', () => go(i, true)));
$$('[data-go]').forEach(a => a.addEventListener('click', e => { const i = +a.dataset.go; if (i >= N) return; e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); go(i, true); }));
addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; if (e.key === 'ArrowRight') go(cur + 1, true); if (e.key === 'ArrowLeft') go(cur - 1, true); });
// the card row scrolls by itself: finger on phones, trackpad / mouse drag on computers
let drag = null, moved = false;
track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; drag = { x: e.clientX, l: track.scrollLeft }; moved = false; });
addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('drag'); } if (moved) track.scrollLeft = drag.l - dx; });
addEventListener('pointerup', () => { if (!drag) return; drag = null; requestAnimationFrame(() => track.classList.remove('drag')); });
track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
track.addEventListener('dragstart', e => e.preventDefault());
let x0 = null; sl.addEventListener('touchstart', e => { x0 = e.target.closest('[data-cards]') ? null : e.touches[0].clientX; }, { passive: true });
sl.addEventListener('touchend', e => { if (x0 === null || sl.classList.contains('inside')) { x0 = null; return; } const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1), true); x0 = null; }, { passive: true });
let inView = true, hover = false;
new IntersectionObserver(es => { inView = es[0].isIntersecting; if (liveId) { stage?.pause(!inView); music(inView ? stage?.music : null); } }, { threshold: .4 }).observe(sl);
$('[data-cards]').addEventListener('pointerenter', () => { hover = true; }); $('[data-cards]').addEventListener('pointerleave', () => { hover = false; });
function restart() { ticks = 0; clearInterval(timer); if (!still) timer = setInterval(() => { if (!inView || hover || document.hidden || sl.classList.contains('inside')) return; if (liveId && ++ticks < 3) return; go(cur + 1); }, 7000); }
order(); paintMeta(); paintLive(); restart();
requestAnimationFrame(() => html.classList.add('sl-on'));

