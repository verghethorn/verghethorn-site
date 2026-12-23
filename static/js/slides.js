// VERGHÉTHORN home: a full-screen slider. The next card grows from its place to the whole screen and becomes the new
// background; the title slides out and the new one slides in; the cards move along. Every slide has its own sound.
import { sfx, isMuted, setMuted, unlock } from './sfx.js';
import './lang.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const cfg = JSON.parse($('#sl-cfg').textContent);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const N = cfg.s.length;
const phone = () => innerWidth < 640 && innerHeight > innerWidth;
const px = () => innerWidth * devicePixelRatio;
// the first slide shows the hill; its comic letters are separate pictures on top of it
const big = id => `/media/s/${id === 'studio' ? 'hill' : id}-${phone() ? 'm' : px() > 2600 ? 3840 : px() > 1300 ? 2560 : 1280}.webp?v=${cfg.v}`;
const card = id => `/media/s/${id}-card.webp?v=${cfg.v}`;

/* sound */
const sndBtn = $('[data-sound]');
const paintSnd = () => { const m = isMuted(); sndBtn.setAttribute('aria-pressed', String(!m)); sndBtn.setAttribute('aria-label', m ? sndBtn.dataset.off : sndBtn.dataset.on); };
paintSnd(); sndBtn.addEventListener('click', () => { setMuted(!isMuted()); paintSnd(); sfx('chime'); });
addEventListener('pointerdown', unlock, { once: true, passive: true });
$$('[data-snd]').forEach(a => { a.addEventListener('pointerenter', () => sfx('soft')); a.addEventListener('click', () => sfx('pop')); });

const sl = $('[data-sl]'), bg = $('[data-bg]'), txt = $('[data-text]');
const track = $('[data-cards]'), cards = $$('[data-card]'), num = $('[data-num]'), prog = $('[data-prog]');
let cur = 0, busy = false;
const sign = $('.sl-sign', bg)?.cloneNode(true);
// a focused card at the edge must never scroll the slider sideways
sl.addEventListener('scroll', () => { if (sl.scrollLeft) sl.scrollLeft = 0; });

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
// When a picture opens, the cards fold into small thumbnails so nothing covers the view.
// A tap on the picture (or the arrow button) unfolds them; the next opening folds them again. The first screen keeps them large.
const up = $('[data-up]');
let snapT = 0;
const fold = on => {
  on = on && cur !== 0;
  // while the cards change size the row stays at its first card
  track.style.scrollSnapType = 'none'; track.scrollLeft = 0; clearTimeout(snapT); snapT = setTimeout(() => { track.scrollLeft = 0; track.style.scrollSnapType = ''; }, 900);
  sl.classList.toggle('mini', on); up.setAttribute('aria-expanded', String(!on));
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

const go = n => {
  n = (n + N) % N; if (n === cur || busy) return;
  busy = true;
  const s = cfg.s[n], li = cards[n], sr = sl.getBoundingClientRect();
  let r = li.getBoundingClientRect(); if (!r.width || r.left > innerWidth) r = { left: innerWidth - 40, top: sr.top + sr.height * .5, width: 40, height: 60 };
  const fly = document.createElement('div'); fly.className = 'sl-fly';
  fly.style.cssText = `left:${r.left - sr.left}px;top:${r.top - sr.top}px;width:${r.width}px;height:${r.height}px;background-image:url('${big(s.id)}'),url('${card(s.id)}')`;
  sl.insertBefore(fly, $('.sl-shade'));
  sfx(cfg.snd[n] || 'whoosh');
  requestAnimationFrame(() => requestAnimationFrame(() => { fly.classList.add('go'); }));
  cur = n; textSwap(s); flip(order); paintMeta(); fold(true);
  if (track.scrollLeft) track.scrollTo({ left: 0, behavior: still ? 'auto' : 'smooth' });
  setTimeout(() => {
    const b = document.createElement('div'); b.className = 'sl-b on'; b.style.backgroundImage = `url('${big(s.id)}'),url('${card(s.id)}')`;
    if (sign && s.id === 'studio') { fit(); b.append(sign.cloneNode(true)); }
    bg.append(b); [...bg.children].slice(0, -1).forEach(x => x.remove()); fly.remove(); busy = false;
  }, still ? 30 : 1150);
};

/* controls: arrows, cards, keys, swipe, menu anchors. A slide opens only when somebody asks for it. */
$('[data-next]').addEventListener('click', () => go(cur + 1));
$('[data-prev]').addEventListener('click', () => go(cur - 1));
const toggle = () => { if (busy || cur === 0) return; sfx('soft'); fold(!sl.classList.contains('mini')); };
up.addEventListener('click', toggle);
sl.addEventListener('click', e => { if (!e.target.closest('a,button,[data-cards],.sl-ctrl') && !String(getSelection())) toggle(); });
cards.forEach((li, i) => $('button', li).addEventListener('click', () => go(i)));
$$('[data-go]').forEach(a => a.addEventListener('click', e => { const i = +a.dataset.go; if (i >= N) return; e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); go(i); }));
addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
// the card row scrolls by itself: finger on phones, trackpad / mouse drag on computers
let drag = null, moved = false;
track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; drag = { x: e.clientX, l: track.scrollLeft }; moved = false; });
addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('drag'); } if (moved) track.scrollLeft = drag.l - dx; });
addEventListener('pointerup', () => { if (!drag) return; drag = null; requestAnimationFrame(() => track.classList.remove('drag')); });
track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
track.addEventListener('dragstart', e => e.preventDefault());
let x0 = null; sl.addEventListener('touchstart', e => { x0 = e.target.closest('[data-cards]') ? null : e.touches[0].clientX; }, { passive: true });
sl.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
// on phones the comic letters stand between the buttons and the cards, and take the size that is free there
const fit = () => {
  if (!phone() || cur !== 0) return;
  const r = sl.getBoundingClientRect(), top = $('.sl-act', txt).getBoundingClientRect().bottom, bot = cards.find(li => !li.classList.contains('cur')).getBoundingClientRect().top;
  const k = Math.min(1, (bot - top - 14) / (r.width * 250 / 1100));
  sl.style.setProperty('--lb', `${Math.round(r.bottom - bot + 8)}px`); sl.style.setProperty('--ls', k < .4 ? 0 : k.toFixed(3));
};
order(); paintMeta(); fit(); addEventListener('resize', fit); document.fonts?.ready.then(fit);
requestAnimationFrame(() => html.classList.add('sl-on'));

