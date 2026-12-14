// Contacts: glass cards placed like the home slider — four in view, the rest past the edge, arrows move the row.
// A card is the link itself: pressing it plays a sound, the card grows big, and the messenger opens straight away
// (in a new tab, so the site stays open behind it).
import { sfx, isMuted, setMuted, unlock } from './sfx.js';
import './lang.js';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const sndBtn = $('[data-sound]');
const paintSnd = () => { const m = isMuted(); sndBtn.setAttribute('aria-pressed', String(!m)); sndBtn.setAttribute('aria-label', m ? sndBtn.dataset.off : sndBtn.dataset.on); };
paintSnd(); sndBtn.addEventListener('click', () => { setMuted(!isMuted()); paintSnd(); sfx('chime'); });
addEventListener('pointerdown', unlock, { once: true, passive: true });
requestAnimationFrame(() => document.documentElement.classList.add('sl-on'));

/* the row: shift by one card with the arrows (and swipe) */
const rail = $('[data-ct-rail]'), cards = $$('li', rail), prog = $('[data-ct-prog]');
let at = 0;
const step = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 0);
const max = () => Math.max(0, cards.length - 4);
const paint = () => { rail.style.transform = `translateX(${-at * step()}px)`; prog.style.transform = `scaleX(${(at + 4) / cards.length})`; };
const move = d => { const n = Math.min(max(), Math.max(0, at + d)); if (n === at) return; at = n; sfx('whoosh'); paint(); };
$('[data-ct-next]').addEventListener('click', () => move(1));
$('[data-ct-prev]').addEventListener('click', () => move(-1));
let x0 = null; rail.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
rail.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1); x0 = null; }, { passive: true });
addEventListener('resize', paint); paint();
const sec = $('.ctx'); sec.addEventListener('scroll', () => { if (sec.scrollLeft) sec.scrollLeft = 0; });

/* press: sound + the card grows into a big glass card while the link opens */
const grow = a => {
  if (still) return;
  const r = a.getBoundingClientRect();
  const fly = document.createElement('div'); fly.className = 'ctx-fly'; fly.setAttribute('aria-hidden', 'true');
  const t = document.createElement('b'); t.textContent = a.textContent.trim(); fly.append(t);
  const W = Math.min(440, innerWidth - 32), H = Math.min(W * 1.4, innerHeight * .86), w = Math.min(W, H / 1.4);
  Object.assign(fly.style, { left: `${(innerWidth - w) / 2}px`, top: `${(innerHeight - w * 1.4) / 2}px`, width: `${w}px`, height: `${w * 1.4}px` });
  document.body.append(fly);
  const sx = r.width / w, sy = r.height / (w * 1.4), dx = r.left - (innerWidth - w) / 2, dy = r.top - (innerHeight - w * 1.4) / 2;
  fly.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 1 }, { transform: 'none', opacity: 1, offset: .55 }, { transform: 'none', opacity: 1, offset: .85 }, { transform: 'scale(1.04)', opacity: 0 }], { duration: 1500, easing: 'cubic-bezier(.7,0,.2,1)' }).finished.then(() => fly.remove(), () => fly.remove());
};
$$('[data-ct]').forEach(a => {
  a.addEventListener('pointerenter', () => sfx('soft'));
  a.addEventListener('click', () => { sfx('whoosh'); setTimeout(() => sfx('chime'), 420); grow(a); });
});
