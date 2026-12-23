// Contacts: one wide email card. The card opens a new letter; the round button copies the address
// (for computers where no mail program is set up).
import { sfx, isMuted, setMuted, unlock } from './sfx.js';
import './lang.js';
const $ = s => document.querySelector(s);

const sndBtn = $('[data-sound]');
const paintSnd = () => { const m = isMuted(); sndBtn.setAttribute('aria-pressed', String(!m)); sndBtn.setAttribute('aria-label', m ? sndBtn.dataset.off : sndBtn.dataset.on); };
paintSnd(); sndBtn.addEventListener('click', () => { setMuted(!isMuted()); paintSnd(); sfx('chime'); });
addEventListener('pointerdown', unlock, { once: true, passive: true });
requestAnimationFrame(() => document.documentElement.classList.add('sl-on'));

const card = $('[data-ct]');
card.addEventListener('pointerenter', () => sfx('soft'));
card.addEventListener('click', () => { sfx('whoosh'); setTimeout(() => sfx('chime'), 420); });

const copy = $('[data-ct-copy]'), note = copy.querySelector('span');
let timer = 0;
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.ctCopy); } catch { return; }
  sfx('ding'); note.textContent = copy.dataset.done;
  clearTimeout(timer); timer = setTimeout(() => { note.textContent = ''; }, 2200);
});
