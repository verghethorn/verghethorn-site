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
  sl.classList.toggle('mini', on); if (win) { if (on) win.v.play().catch(() => {}); else win.v.pause(); } up.setAttribute('aria-expanded', String(!on));
};
const paintMeta = () => { num.textContent = String(cur + 1).padStart(2, '0'); prog.style.transform = `scaleX(${(cur + 1) / N})`; sl.dataset.cur = cfg.s[cur].id; };

const setText = s => {
  $('[data-k]', txt).textContent = s.k;
  $('[data-title]', txt).replaceChildren(...s.t.map(x => { const ln = document.createElement('span'), b = document.createElement('b'); ln.className = 'tl'; b.textContent = x; ln.append(b); return ln; }));
  $('[data-p]', txt).textContent = s.p;
  $('[data-href]', txt).href = s.href;
  paintVid(s);
};
const textSwap = s => new Promise(res => {
  if (still) { setText(s); return res(); }
  txt.classList.add('out');
  setTimeout(() => { setText(s); txt.classList.remove('out'); txt.classList.add('pre'); void txt.offsetWidth; txt.classList.remove('pre'); res(); }, 520);
});

// A slide can carry our own video. It opens in a window over the picture, silent at first, every time the slide opens; the cards below stay in reach.
// The cross closes the window (a tap on the picture brings it back), a tap on the video opens it full screen with sound.
let win = null, shut = false, warm = null;
const clip = (n, big) => `/media/clips/${n}-${big ? 1080 : 720}.mp4?v=${cfg.v}`;
const cut = s => (phone() && s.vid.tall) || s.vid.wide;
const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = { x: ico('<path d="M6 6l12 12M18 6 6 18"/>'), full: ico('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'),
  on: ico('<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'), off: ico('<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>') };
const paintVid = s => { const on = !!s.vid && !shut; sl.classList.toggle('vid', on); sl.classList.toggle('vid-tall', on && cut(s) === s.vid.tall); };
// the video starts loading while the picture is still opening, so it plays at once
const warmUp = s => { warm = null; if (!s.vid) return; const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto'; v.poster = `/media/clips/${cut(s)}.webp?v=${cfg.v}`; v.src = clip(cut(s)); v.load(); warm = { n: cut(s), v }; };
// a phone in low-power mode may refuse to start a video by itself: then the first touch starts it
const start = v => v.play().catch(() => addEventListener('pointerup', () => { if (win?.v === v && v.paused && !dlg) v.play().catch(() => {}); }, { once: true }));
const dropVid = () => { if (!win) return; const w = win; win = null; w.io.disconnect(); w.v.pause(); w.el.classList.remove('in'); setTimeout(() => { w.v.removeAttribute('src'); w.v.load(); w.el.remove(); }, still ? 0 : 300); };
// the window takes the free space between the header (on phones: the title) and the small cards
const place = () => {
  if (!win) return;
  const r = sl.getBoundingClientRect(), tall = win.tall, ph = innerWidth < 900, rtl = html.dir === 'rtl', c = cards.find(li => !li.classList.contains('cur')).getBoundingClientRect();
  const head = $('header').getBoundingClientRect(), T = $('[data-title]', txt).getBoundingClientRect(), foot = win.foot.offsetHeight;
  const top = (ph && !tall ? T.bottom : head.bottom) - r.top + (ph ? 8 : 16), h = c.top - r.top - top - (ph ? 12 : 26) - foot;
  const side = ph ? 20 : Math.max(20, r.width * .04), room = ph ? (tall ? r.width * .6 : r.width - 40) : r.width * .6 - side, ar = tall ? 9 / 16 : 16 / 9;
  const w = Math.max(120, Math.min(room, h * ar));
  win.el.style.cssText = `width:${w}px;top:${top + Math.max(0, (h - w / ar) / 2)}px;${rtl ? 'left' : 'right'}:${ph && !tall ? (r.width - w) / 2 : side}px`;
  sl.style.setProperty('--vw', `${w}px`);
};
const openVid = s => {
  if (!s.vid || shut || win || cfg.s[cur] !== s) return;
  const n = cut(s), tall = n === s.vid.tall, el = document.createElement('div'); el.className = `sl-vid${tall ? ' tall' : ''}`;
  el.setAttribute('role', 'group'); el.setAttribute('aria-label', s.vid.name);
  el.innerHTML = `<div class="sv-box"><button type="button" class="sv-play" aria-label="${cfg.ui.full}"></button><button type="button" class="sv-b sv-x" aria-label="${cfg.ui.close}">${I.x}</button><button type="button" class="sv-b sv-s"></button><button type="button" class="sv-b sv-f" aria-label="${cfg.ui.full}">${I.full}</button></div><p class="sv-foot"><b>${s.vid.name}</b><span>${s.vid.note}</span></p>`;
  if (warm?.n !== n) warmUp(s);
  const v = warm.v; warm = null; $('.sv-box', el).prepend(v);
  const sb = $('.sv-s', el), paintS = () => { sb.innerHTML = v.muted ? I.off : I.on; sb.setAttribute('aria-label', v.muted ? cfg.ui.on : cfg.ui.off); };
  paintS(); sl.append(el);
  const io = new IntersectionObserver(([e]) => { if (!win || dlg) return; if (!e.isIntersecting) v.pause(); else if (sl.classList.contains('mini')) start(v); }, { threshold: .15 });
  win = { el, v, io, tall, foot: $('.sv-foot', el) }; place(); io.observe(el); start(v);
  requestAnimationFrame(() => el.classList.add('in'));
  setTimeout(place, 900);
  sb.addEventListener('click', () => { v.muted = !v.muted; if (!v.muted) v.play().catch(() => {}); paintS(); });
  $('.sv-x', el).addEventListener('click', () => { sfx('soft'); shut = true; dropVid(); paintVid(s); up.focus({ preventScroll: true }); });
  for (const b of ['.sv-play', '.sv-f']) $(b, el).addEventListener('click', () => fullVid(s, n, v));
};
// full screen: a real dialog, so Esc, the cross and a tap outside the video all lead back to the site
let dlg = null;
const fullVid = (s, n, v) => {
  if (dlg) return;
  v.pause(); dlg = document.createElement('dialog'); dlg.className = 'sv-full'; dlg.setAttribute('aria-label', s.vid.name);
  dlg.innerHTML = `<video controls playsinline autoplay src="${clip(n, px() > 1500 && !phone())}" poster="/media/clips/${n}.webp?v=${cfg.v}"></video><button type="button" class="sv-b sv-x" aria-label="${cfg.ui.close}">${I.x}</button>`;
  document.body.append(dlg); const f = $('video', dlg); f.addEventListener('loadedmetadata', () => { f.currentTime = v.currentTime; }, { once: true });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.sv-x')) dlg.close(); });
  dlg.addEventListener('close', () => { f.pause(); if (win?.v === v) { v.currentTime = f.currentTime; v.play().catch(() => {}); } dlg.remove(); dlg = null; html.classList.remove('sv-lock'); }, { once: true });
  html.classList.add('sv-lock'); dlg.showModal(); f.play().catch(() => {});
};
addEventListener('resize', () => { if (!win) return; const s = cfg.s[cur]; if ((cut(s) === s.vid.tall) !== win.tall) { dropVid(); paintVid(s); openVid(s); } else place(); });

const go = n => {
  n = (n + N) % N; if (n === cur || busy) return;
  busy = true; dropVid(); shut = false; warmUp(cfg.s[n]);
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
    if (sign && s.id === 'studio') { fit(); b.classList.add('hill'); b.append(sign.cloneNode(true)); }
    bg.append(b); [...bg.children].slice(0, -1).forEach(x => x.remove()); fly.remove(); busy = false; openVid(s);
  }, still ? 30 : 1150);
};

/* controls: arrows, cards, keys, swipe, menu anchors. A slide opens only when somebody asks for it. */
$('[data-next]').addEventListener('click', () => go(cur + 1));
$('[data-prev]').addEventListener('click', () => go(cur - 1));
const toggle = () => { if (busy || cur === 0) return; sfx('soft'); fold(!sl.classList.contains('mini')); };
up.addEventListener('click', toggle);
sl.addEventListener('click', e => { if (!e.target.closest('a,button,[data-cards],.sl-ctrl,.sl-vid') && !String(getSelection())) { const s = cfg.s[cur]; if (shut && s.vid && !busy) { shut = false; paintVid(s); fold(true); openVid(s); } else toggle(); } });
cards.forEach((li, i) => li.addEventListener('click', () => go(i)));
$$('[data-go]').forEach(a => a.addEventListener('click', e => { const i = +a.dataset.go; if (i >= N) return; e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); go(i); }));
addEventListener('keydown', e => { if (e.target.closest('input,textarea,dialog')) return; if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
// the card row scrolls by itself: finger on phones, trackpad / mouse drag on computers
let drag = null, moved = false;
track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; drag = { x: e.clientX, l: track.scrollLeft }; moved = false; });
addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('drag'); } if (moved) track.scrollLeft = drag.l - dx; });
addEventListener('pointerup', () => { if (!drag) return; drag = null; requestAnimationFrame(() => track.classList.remove('drag')); });
track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
track.addEventListener('dragstart', e => e.preventDefault());
let x0 = null; sl.addEventListener('touchstart', e => { x0 = e.target.closest('[data-cards]') ? null : e.touches[0].clientX; }, { passive: true });
sl.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
// on phones the picture moves up or down so that the sign on the hill stands right above the cards
const fit = () => {
  if (!phone() || cur !== 0) return;
  const r = sl.getBoundingClientRect(), top = cards.find(li => !li.classList.contains('cur')).getBoundingClientRect().top - r.top;
  const h = Math.max(r.width * 2340 / 1100, r.height), over = h - r.height;
  if (over > 1) sl.style.setProperty('--hy', `${(Math.min(1, Math.max(0, (h * .651 - top + 4) / over)) * 100).toFixed(1)}%`);
};
order(); paintMeta(); fit(); addEventListener('resize', fit); document.fonts?.ready.then(fit);
requestAnimationFrame(() => html.classList.add('sl-on'));
// a link can open a slide with its video at once: /#youtube, /#films, /#ads
const byHash = () => { const i = cfg.s.findIndex(s => s.id === location.hash.slice(1)); if (i > 0) { scrollTo(0, 0); go(i); } };
byHash(); addEventListener('hashchange', byHash);

