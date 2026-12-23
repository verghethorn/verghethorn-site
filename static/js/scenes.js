// Live 3D scenes behind the home slides «Websites» and «Apps». Loaded only when the browser has WebGL2 and motion is allowed;
// without them the slides keep their still pictures. web: pages build themselves in the air. apps: hundreds of icons, one body.
import * as THREE from 'three';
import { EffectComposer } from '/static/vendor/three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from '/static/vendor/three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '/static/vendor/three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '/static/vendor/three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from '/static/vendor/three/addons/environments/RoomEnvironment.js';
import { sfx, note } from './sfx.js';

const GOLD = '#e7b75b', INK = '#0d0b0a';
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, k) => a + (b - a) * k;
const damp = (a, b, l, dt) => mix(a, b, 1 - Math.exp(-l * dt));
const outExpo = x => (x >= 1 ? 1 : 1 - 2 ** (-10 * x));
const inCubic = x => x * x * x;
const load = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const cover = (g, im, x, y, w, h, fx = .5, fy = .5, zoom = 1) => {
  const s = Math.max(w / im.width, h / im.height) * zoom, sw = w / s, sh = h / s;
  g.drawImage(im, (im.width - sw) * fx, (im.height - sh) * fy, sw, sh, x, y, w, h);
};
const dust = (n, box, size, color) => {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = rnd(-box, box); p[i * 3 + 1] = rnd(-box * .6, box * .6); p[i * 3 + 2] = rnd(-box, 3.4); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const map = canvasTex(64, 64, c => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(.35, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
  return new THREE.Points(g, new THREE.PointsMaterial({ size, map, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .55 }));
};
const glow = (color, size, opacity) => {
  const map = canvasTex(256, 256, c => { const r = c.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, '#fff'); r.addColorStop(.25, 'rgba(255,255,255,.55)'); r.addColorStop(.6, 'rgba(255,255,255,.13)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 256, 256); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(size); return s;
};

/* ---------- WEBSITES: a page flies together from its parts, stays, bursts, and the next one is built ---------- */
const PW = 1600, PH = 1000, U = 3.3 / PW;
const SERIF = "'Cormorant Garamond', Georgia, serif", SANS = "'Inter Tight', system-ui, sans-serif", AR = "'Cairo', 'Geeza Pro', 'Segoe UI', sans-serif";
const line = (g, s, x, y, font, color, align = 'left') => { g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); };
const pages = ([pool, office, night]) => [
  [
    { r: [0, 0, 1600, 1000], z: 0, d(g, w, h) { rr(g, 0, 0, w, h, 26); g.clip(); cover(g, pool, 0, 0, w, h, .5, .55); let s = g.createLinearGradient(0, 0, w * .8, 0); s.addColorStop(0, 'rgba(12,8,6,.72)'); s.addColorStop(1, 'rgba(12,8,6,0)'); g.fillStyle = s; g.fillRect(0, 0, w, h); } },
    { r: [60, 46, 1480, 70], z: .16, d(g, w) { g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.moveTo(6, 56); g.lineTo(6, 28); g.arc(27, 28, 21, Math.PI, 0); g.lineTo(48, 56); g.closePath(); g.stroke(); ['Rooms', 'Dining', 'Rooftop', 'Contact'].forEach((s, i) => line(g, s, w - 730 + i * 132, 46, `400 26px ${SANS}`, '#fff')); g.lineWidth = 2; rr(g, w - 178, 6, 174, 58, 29); g.stroke(); line(g, 'Book now', w - 91, 44, `500 25px ${SANS}`, '#f3d49b', 'center'); } },
    { r: [60, 230, 900, 300], z: .34, d(g) { line(g, 'Your evening', 0, 120, `500 142px ${SERIF}`, '#fff'); line(g, 'above the city', 0, 250, `500 142px ${SERIF}`, '#fff'); } },
    { r: [64, 548, 640, 110], z: .24, d(g) { line(g, 'Forty rooms, one rooftop pool', 0, 38, `300 33px ${SANS}`, '#f1e7da'); line(g, 'and a sunset every single day.', 0, 84, `300 33px ${SANS}`, '#f1e7da'); } },
    { r: [1130, 250, 400, 440], z: .52, d(g, w, h) { rr(g, 0, 0, w, h, 24); g.fillStyle = '#f7f1e8'; g.fill(); g.save(); rr(g, 16, 16, w - 32, 268, 14); g.clip(); cover(g, pool, 16, 16, w - 32, 268, .2, .95, 1.9); g.restore(); line(g, 'Sunset suite', 26, 340, `500 42px ${SERIF}`, '#1b1410'); line(g, 'Terrace, 52 m²', 26, 380, `400 23px ${SANS}`, '#7a6c5d'); line(g, 'from $210', 26, 418, `600 25px ${SANS}`, '#a0641f'); } },
    { r: [60, 780, 1480, 150], z: .42, d(g, w, h) { rr(g, 0, 0, w, h, 26); g.fillStyle = '#17100c'; g.fill(); [['Arrival', 'Friday'], ['Departure', 'Sunday'], ['Guests', '2 adults']].forEach(([a, b], i) => { line(g, a, 50 + i * 340, 60, `400 23px ${SANS}`, '#e2b36c'); line(g, b, 50 + i * 340, 106, `500 35px ${SANS}`, '#fff'); }); rr(g, w - 340, 32, 305, 86, 18); g.fillStyle = GOLD; g.fill(); line(g, 'Check rooms', w - 187, 86, `600 31px ${SANS}`, '#1b130a', 'center'); } },
  ],
  [
    { r: [0, 0, 1600, 1000], z: 0, d(g, w, h) { rr(g, 0, 0, w, h, 26); g.fillStyle = '#e9e2d6'; g.fill(); } },
    { r: [60, 46, 1480, 60], z: .14, d(g, w) { line(g, 'Atelier', 50, 44, `500 44px ${SERIF}`, '#1d1916'); ['Projects', 'Process', 'Journal', 'Contact'].forEach((s, i) => line(g, s, w - 600 + i * 160, 42, `400 26px ${SANS}`, '#3b342d')); } },
    { r: [690, 150, 850, 610], z: .26, d(g, w, h) { rr(g, 0, 0, w, h, 20); g.clip(); cover(g, office, 0, 0, w, h, .5, .5); } },
    { r: [130, 210, 860, 380], z: .4, d(g) { ['Rooms with', 'a quiet', 'character'].forEach((s, i) => line(g, s, 0, 112 + i * 118, `500 116px ${SERIF}`, '#1d1916')); } },
    { r: [150, 640, 330, 88], z: .36, d(g, w, h) { rr(g, 0, 0, w, h, 44); g.fillStyle = '#7d2f22'; g.fill(); line(g, 'See the projects', w / 2, 55, `500 28px ${SANS}`, '#fff', 'center'); } },
    ...[0, 1, 2].map(i => ({ r: [110 + i * 480, 800, 460, 150], z: .34 + i * .08, d(g, w, h) { rr(g, 0, 0, w, h, 18); g.fillStyle = '#fbf8f2'; g.fill(); g.save(); rr(g, 14, 14, 160, h - 28, 10); g.clip(); cover(g, office, 14, 14, 160, h - 28, [.1, .55, .95][i], .7, 2.6); g.restore(); line(g, ['House by the lake', 'Reading room', 'Hill studio'][i], 200, 72, `500 35px ${SERIF}`, '#1d1916'); line(g, ['Private home', 'Public interior', 'Workspace'][i], 200, 108, `400 23px ${SANS}`, '#83776a'); } })),
  ],
  [
    { r: [0, 0, 1600, 1000], z: 0, d(g, w, h) { rr(g, 0, 0, w, h, 26); g.clip(); cover(g, night, 0, 0, w, h, .0, .6, 1.75); let s = g.createLinearGradient(w, 0, w * .15, 0); s.addColorStop(0, 'rgba(14,8,4,.9)'); s.addColorStop(1, 'rgba(14,8,4,.1)'); g.fillStyle = s; g.fillRect(0, 0, w, h); } },
    { r: [60, 46, 1480, 70], z: .16, d(g, w) { line(g, 'مرسى', w, 50, `700 46px ${AR}`, GOLD, 'right'); ['القائمة', 'الأمسيات', 'اتصل بنا'].forEach((s, i) => line(g, s, w - 220 - i * 170, 46, `400 27px ${AR}`, '#fff', 'right')); g.strokeStyle = GOLD; g.lineWidth = 2; rr(g, 4, 6, 190, 58, 29); g.stroke(); line(g, 'احجز طاولة', 99, 45, `600 25px ${AR}`, '#f3d49b', 'center'); } },
    { r: [560, 220, 980, 330], z: .36, d(g, w) { line(g, 'عشاء على', w, 122, `700 128px ${AR}`, '#fff', 'right'); line(g, 'ضوء الميناء', w, 278, `700 128px ${AR}`, '#fff', 'right'); } },
    { r: [860, 570, 680, 70], z: .26, d(g, w) { line(g, 'مائدة هادئة وأضواء المدينة على الماء', w, 46, `400 34px ${AR}`, '#f1e3cd', 'right'); } },
    ...[0, 1, 2].map(i => ({ r: [1060 - i * 500, 730, 480, 200], z: .4 + i * .09, d(g, w, h) { rr(g, 0, 0, w, h, 24); g.fillStyle = i ? '#1a110b' : GOLD; g.fill(); line(g, ['الليلة', 'الخميس', 'الجمعة'][i], w - 34, 88, `700 46px ${AR}`, i ? '#fff' : '#1a110b', 'right'); line(g, ['من ٧ مساءً', 'موسيقى هادئة', 'عشاء العائلة'][i], w - 34, 146, `400 29px ${AR}`, i ? '#dcc6a4' : '#4c3310', 'right'); } })),
  ],
];

async function webScene(cfg) {
  const pics = await Promise.all(['pool', 'office', 'night'].map(n => load(`/media/s/live-${n}.webp?v=${cfg.v}`)));
  await Promise.all([`500 100px ${SERIF}`, `400 30px ${SANS}`, `600 30px ${SANS}`].map(f => document.fonts.load(f)).concat([document.fonts.load(`700 60px ${AR}`, 'مرسى'), document.fonts.load(`400 30px ${AR}`, 'مرسى')])).catch(() => {});
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#0f0a08'); scene.fog = new THREE.Fog('#0f0a08', 7, 17);
  const root = new THREE.Group(); scene.add(root);
  const shadowTex = canvasTex(256, 160, (g, w, h) => { g.filter = 'blur(14px)'; g.fillStyle = '#000'; rr(g, 34, 34, w - 68, h - 68, 10); g.fill(); });
  const plane = new THREE.PlaneGeometry(1, 1);
  const sets = pages(pics).map((blocks, k) => {
    const group = new THREE.Group(); root.add(group);
    const parts = blocks.map((b, i) => {
      const [x, y, w, h] = b.r, res = b.r[2] > 1500 && b.r[3] > 900 ? 1.25 : 1.4;
      const map = canvasTex(Math.round(w * res), Math.round(h * res), g => { g.scale(res, res); b.d(g, w, h); });
      const o = new THREE.Group(), m = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false })); m.scale.set(w * U, h * U, 1); m.renderOrder = 10 + i * 2; o.add(m);
      const sh = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 })); sh.scale.set(w * U * 1.32, h * U * 1.5, 1); sh.position.set(.02, -.05, -b.z * .9); sh.renderOrder = 9 + i * 2; o.add(sh);
      const mir = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false, opacity: 0 })); mir.renderOrder = 2; mir.matrixAutoUpdate = false; group.add(mir);
      group.add(o);
      const home = new THREE.Vector3((x + w / 2 - PW / 2) * U, (PH / 2 - y - h / 2) * U, b.z * 1.3), a = Math.atan2(home.y, home.x || .1) + rnd(-.5, .5);
      return { o, m, sh, mir, home, card: i > 0, from: new THREE.Vector3(Math.cos(a) * rnd(2.6, 5), Math.sin(a) * rnd(1.8, 3.4), i ? rnd(1.2, 3.6) : -5), rot: new THREE.Euler(rnd(-1.6, 1.6), rnd(-2, 2), rnd(-.9, .9)), delay: i * .13, hit: false, push: 0, w: w * U, h: h * U };
    });
    group.visible = false; return { group, parts };
  });
  // the same pages, whole and dim, drift past in the depth
  const whole = pages(pics).map(bl => canvasTex(640, 400, g => { g.scale(.4, .4); bl.forEach(q => { g.save(); g.translate(q.r[0], q.r[1]); q.d(g, q.r[2], q.r[3]); g.restore(); }); }));
  const far = Array.from({ length: 18 }, (_, i) => { const m = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: whole[i % 3], color: '#c9a88c', transparent: true, depthWrite: false, opacity: 0, side: THREE.DoubleSide })); const s = rnd(1, 1.7), a = i * 2.4, r = rnd(3.5, 6); m.scale.set(s * 1.6, s, 1); m.position.set(Math.cos(a) * r, Math.sin(a) * r * .66, -16 + i * 1.05); m.rotation.set(rnd(-.25, .25), -Math.cos(a) * .75, rnd(-.1, .1)); m.renderOrder = 1; scene.add(m); return m; });
  const motes = dust(420, 9, .045, '#f0c98a'); scene.add(motes);
  const sun = glow('#d9702c', 9, .6); sun.position.set(2.4, .8, -7); scene.add(sun);
  const sun2 = glow('#7c2f16', 14, .35); sun2.position.set(-5, -3, -9); scene.add(sun2);

  let k = 0, t = 0, phase = 'in', life = 0, burst = 0, ready = false;
  const HOLD = 6.2, v = new THREE.Vector3(), q0 = new THREE.Quaternion(), qr = new THREE.Quaternion(), MIR = new THREE.Matrix4().makeScale(1, -1, 1);
  const start = n => { sets[k].group.visible = false; k = (n + sets.length) % sets.length; sets[k].group.visible = true; sets[k].parts.forEach(p => { p.hit = false; p.push = 0; }); t = 0; phase = 'in'; };
  const leave = () => { if (phase === 'out' || !ready) return; phase = 'out'; t = 0; sfx('burst'); };
  return {
    scene, bloom: [.3, .7, 1.02], tone: THREE.NoToneMapping, music: 'air',
    enter() { start(0); life = 0; }, tap() { leave(); },
    still(n = 0, sec = 4) { start(n); for (let i = 0; i < sec * 60; i++) this.step(1 / 60, { x: .1, y: 0 }, (this._l || {}).open || 0, this._l || {}); },
    step(dt, ptr, open, L) {
      t += dt; life += dt; ready = phase === 'hold';
      const S = sets[k], total = S.parts.length * .13 + 1.25;
      if (phase === 'in' && t > total) { phase = 'hold'; t = 0; ready = true; }
      if (phase === 'hold' && t > HOLD) leave();
      if (phase === 'out' && t > 1.05) { start(k + 1); }
      const fit = L.fit ?? 1;
      root.position.x = damp(root.position.x, mix(L.x ?? 0, 0, open), life < .1 ? 99 : 2.6, dt); root.position.y = damp(root.position.y, mix(L.y ?? 0, .12, open), life < .1 ? 99 : 2.6, dt);
      root.scale.setScalar(damp(root.scale.x, mix(L.s ?? 1, L.so ?? 1.08, open) * fit, life < .1 ? 99 : 2.6, dt));
      root.rotation.y = damp(root.rotation.y, mix(L.yaw ?? -.42, -.2, open) + ptr.x * .32, 3.4, dt); root.rotation.x = damp(root.rotation.x, -.02 - ptr.y * .2, 3.4, dt); root.rotation.z = Math.sin(life * .4) * .012;
      S.parts.forEach((p, i) => {
        let e, op;
        if (phase === 'out') { const x = clamp((t - (S.parts.length - 1 - i) * .035) / .72); e = 1 - inCubic(x); op = 1 - clamp((x - .55) / .45); }
        else if (phase === 'in') { const x = clamp((t - p.delay) / 1.2); e = outExpo(x); op = clamp(x * 5); if (!p.hit && x > .3) { p.hit = true; sfx(i ? 'lock' : 'swell'); } }
        else { e = 1; op = 1; }
        const near = 1 - clamp(Math.hypot((ptr.x * 2.2) - p.home.x - .2, (ptr.y * 1.4) - p.home.y) / 1.1); p.push = damp(p.push, p.card && e === 1 ? near * .22 : 0, 5, dt);
        v.lerpVectors(p.from, p.home, e); v.z += p.push + (p.card ? Math.sin(life * .9 + i) * .012 * e : 0); p.o.position.copy(v);
        qr.setFromEuler(p.rot); p.o.quaternion.slerpQuaternions(qr, q0, e);
        p.m.material.opacity = op; p.sh.material.opacity = p.card ? op * .55 * clamp((e - .9) * 10) : 0;
        p.o.updateMatrix(); p.mir.matrix.copy(p.o.matrix).multiply(p.m.matrix.compose(p.m.position, p.m.quaternion, p.m.scale)); p.mir.matrix.premultiply(MIR); p.mir.matrix.elements[13] -= 2.36; p.mir.material.opacity = op * .1 * clamp((e - .8) * 5);
      });
      far.forEach(m => { m.position.z += dt * (.5 + (phase === 'out' ? 3.5 : 0)); if (m.position.z > 1.5) m.position.z = -16; m.material.opacity = clamp((m.position.z + 16) / 6) * clamp((1.5 - m.position.z) / 5) * .5; });
      motes.rotation.y = life * .015; motes.position.y = Math.sin(life * .2) * .2;
    },
  };
}

/* ---------- APPS: a living body of icons. It breathes, flows into a wave and a ring, and scatters from the finger ---------- */
const GLYPH = [
  g => { rr(g, 66, 74, 124, 88, 24); g.stroke(); g.beginPath(); g.moveTo(96, 162); g.lineTo(92, 190); g.lineTo(124, 163); g.stroke(); },
  g => { g.beginPath(); g.moveTo(60, 78); g.lineTo(82, 78); g.lineTo(100, 154); g.lineTo(178, 154); g.lineTo(194, 98); g.lineTo(88, 98); g.stroke(); [112, 168].forEach(x => { g.beginPath(); g.arc(x, 182, 9, 0, 7); g.fill(); }); },
  g => { rr(g, 68, 76, 120, 112, 20); g.stroke(); g.beginPath(); g.moveTo(68, 110); g.lineTo(188, 110); g.moveTo(100, 62); g.lineTo(100, 88); g.moveTo(156, 62); g.lineTo(156, 88); g.moveTo(104, 148); g.lineTo(122, 166); g.lineTo(154, 132); g.stroke(); },
  g => { g.beginPath(); g.arc(128, 110, 46, Math.PI * .84, Math.PI * .16); g.lineTo(128, 198); g.closePath(); g.stroke(); g.beginPath(); g.arc(128, 110, 15, 0, 7); g.stroke(); },
  g => { g.beginPath(); g.moveTo(128, 186); g.bezierCurveTo(40, 130, 66, 64, 104, 74); g.bezierCurveTo(120, 78, 128, 94, 128, 98); g.bezierCurveTo(128, 94, 136, 78, 152, 74); g.bezierCurveTo(190, 64, 216, 130, 128, 186); g.stroke(); },
  g => { rr(g, 60, 82, 136, 94, 18); g.stroke(); g.beginPath(); g.moveTo(60, 114); g.lineTo(196, 114); g.moveTo(82, 150); g.lineTo(118, 150); g.stroke(); },
  g => { g.beginPath(); g.moveTo(78, 186); g.lineTo(78, 142); g.moveTo(112, 186); g.lineTo(112, 104); g.moveTo(146, 186); g.lineTo(146, 126); g.moveTo(180, 186); g.lineTo(180, 74); g.stroke(); },
  g => { g.beginPath(); g.moveTo(104, 78); g.lineTo(180, 128); g.lineTo(104, 178); g.closePath(); g.stroke(); },
  g => { g.beginPath(); g.moveTo(74, 166); g.lineTo(182, 166); g.bezierCurveTo(164, 146, 168, 122, 164, 108); g.bezierCurveTo(158, 62, 98, 62, 92, 108); g.bezierCurveTo(88, 122, 92, 146, 74, 166); g.stroke(); g.beginPath(); g.arc(128, 180, 14, .2, Math.PI - .2); g.stroke(); },
  g => { rr(g, 62, 88, 132, 96, 22); g.stroke(); g.beginPath(); g.arc(128, 136, 25, 0, 7); g.stroke(); g.beginPath(); g.moveTo(102, 88); g.lineTo(112, 70); g.lineTo(144, 70); g.lineTo(154, 88); g.stroke(); },
];
//        tile        glyph      metal rough
const SKIN = [['#f3eadc', '#7d2f22', 0, .34], ['#e0a53c', '#2a1a08', .85, .26], ['#1c1714', '#e7b75b', .3, .3], ['#8c2f1f', '#fbe9d2', .1, .32], ['#c9713a', '#2a1206', .75, .3], ['#efe2cd', '#1c1714', 0, .4], ['#3a1712', '#f0b879', .3, .3], ['#e7b75b', '#3a1a0c', .8, .24], ['#1f5a58', '#f6e7cd', .15, .3], ['#241c18', '#f3eadc', .4, .28]];

function appsScene(cfg, renderer, small) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#120a07'); scene.fog = new THREE.Fog('#120a07', 6.5, 13);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .42; pm.dispose();
  const key = new THREE.DirectionalLight('#ffd9a8', 1.75); key.position.set(-3, 4, 5); scene.add(key);
  const rim = new THREE.PointLight('#ff7a2e', 60, 14); rim.position.set(3.2, 1.6, -3.2); scene.add(rim);
  const low = new THREE.PointLight('#3fb5b0', 10, 9); low.position.set(-3.4, -2.6, 1.5); scene.add(low);
  const sun = glow('#ff9a4a', 7.5, .75), halo = glow('#a83c17', 15, .5); sun.position.set(.6, .5, -3.4); halo.position.set(0, 0, -5); const root = new THREE.Group(); root.add(sun, halo); scene.add(root);
  const motes = dust(260, 7, .04, '#ffcf96'); scene.add(motes);

  const N = small ? 300 : 460, T = GLYPH.length, per = Math.ceil(N / T), n = per * T;
  const a = .43, r = .2, sh = new THREE.Shape(); sh.moveTo(-a + r, -a); sh.lineTo(a - r, -a); sh.absarc(a - r, -a + r, r, -Math.PI / 2, 0); sh.lineTo(a, a - r); sh.absarc(a - r, a - r, r, 0, Math.PI / 2); sh.lineTo(-a + r, a); sh.absarc(-a + r, a - r, r, Math.PI / 2, Math.PI); sh.lineTo(-a, -a + r); sh.absarc(-a + r, -a + r, r, Math.PI, Math.PI * 1.5);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: .1, bevelEnabled: true, bevelThickness: .07, bevelSize: .07, bevelSegments: small ? 2 : 4, curveSegments: small ? 5 : 8 }); geo.translate(0, 0, -.05);
  const uv = geo.attributes.uv, ps = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / (2 * a) + .5, ps.getY(i) / (2 * a) + .5);
  const inst = SKIN.map(([bgc, fg, metalness, roughness], i) => {
    const map = canvasTex(256, 256, g => { g.fillStyle = bgc; g.fillRect(0, 0, 256, 256); g.strokeStyle = g.fillStyle = fg; g.lineWidth = 13; g.lineCap = g.lineJoin = 'round'; GLYPH[i](g); });
    const m = new THREE.InstancedMesh(geo, [new THREE.MeshStandardMaterial({ map, metalness, roughness }), new THREE.MeshStandardMaterial({ color: bgc, metalness, roughness })], per); m.frustumCulled = false; root.add(m); return m;
  });
  const P = [], golden = Math.PI * (3 - Math.sqrt(5)), R = 1.62;
  for (let i = 0; i < n; i++) { const y = 1 - (i + .5) / n * 2, q = Math.sqrt(1 - y * y), th = i * golden; P.push({ d: new THREE.Vector3(Math.cos(th) * q, y, Math.sin(th) * q), p: new THREE.Vector3(rnd(-9, 9), rnd(-6, 6), rnd(-9, 4)), v: new THREE.Vector3(), q: new THREE.Quaternion().random(), s: (small ? .31 : .255) * rnd(.72, 1.22), k: rnd(5, 9), spin: 0, j: Math.random() }); }
  const order = P.map((_, i) => i).sort(() => Math.random() - .5);
  let time = 0, f = 0, ft = 0, last = 0, quiet = 0;
  const M = new THREE.Matrix4(), S3 = new THREE.Vector3(), to = new THREE.Vector3(), nrm = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), Q = new THREE.Quaternion(), w = new THREE.Vector3(), inv = new THREE.Matrix4(), ro = new THREE.Vector3(), rd = new THREE.Vector3(), rot = new THREE.Euler(), qs = new THREE.Quaternion();
  const cols = small ? 15 : 26;
  const target = (i, o) => {
    if (f === 0) { const b = 1 + Math.sin(time * 1.1 + o.d.y * 3) * .035 + Math.sin(time * .7 + o.d.x * 4) * .03; nrm.copy(o.d).applyEuler(rot.set(.22, time * .2, 0)); to.copy(nrm).multiplyScalar(R * b); }
    else if (f === 1) { const c = i % cols, l = Math.floor(i / cols), rows = Math.ceil(n / cols), x = (c / (cols - 1) - .5) * (small ? 4.2 : 6.6), z = (l / (rows - 1) - .5) * 4.4, h = Math.sin(x * 1.25 + time * 1.5) * .42 + Math.cos(z * 1.6 + time * 1.1) * .3; to.set(x, h - z * .42 + .1, z * .8 - .4); nrm.set(-Math.cos(x * 1.25 + time * 1.5) * .45, .5, 1).normalize(); }
    else { const u = (i * golden) + time * .28, m = i / n * Math.PI * 2 * 9 + time * .5, rr0 = 1.85, r1 = .5; w.set(Math.cos(u), Math.sin(u), 0); to.copy(w).multiplyScalar(rr0 + Math.cos(m) * r1); to.z = Math.sin(m) * r1; nrm.copy(w).multiplyScalar(Math.cos(m)); nrm.z = Math.sin(m); to.applyEuler(rot.set(-.9, .35, 0)); nrm.applyEuler(rot); nrm.z += .5; nrm.normalize(); }
  };
  const shock = (power, at) => P.forEach(o => { w.copy(o.p).sub(at); const d = Math.max(w.length(), .3); o.v.addScaledVector(w.normalize(), power / (d * .6 + .5)); o.spin = 1; });
  return {
    scene, bloom: [.26, .55, .92], tone: THREE.ACESFilmicToneMapping, music: 'warm',
    enter() { f = 0; ft = 0; P.forEach(o => { o.v.set(0, 0, 0); o.p.copy(o.d).multiplyScalar(rnd(5, 10)); o.p.z -= 2; }); sfx('swell'); },
    tap(ray) { ro.copy(ray.origin); rd.copy(ray.direction); inv.copy(root.matrixWorld).invert(); ro.applyMatrix4(inv); rd.transformDirection(inv); w.set(0, 0, 0); ray && w.copy(ro).addScaledVector(rd, -ro.dot(rd)); shock(9, w.clone()); sfx('burst'); [0, 2, 4].forEach((k, i) => setTimeout(() => note(k), i * 90)); setTimeout(() => { f = (f + 1) % 3; ft = 0; }, 650); },
    still(n = 0, sec = 2.5) { f = n; ft = 0; P.forEach(o => o.p.copy(o.d).multiplyScalar(R)); for (let i = 0; i < sec * 60; i++) this.step(1 / 60, { x: 0, y: 0 }, (this._l || {}).open || 0, this._l || {}); },
    step(dt, ptr, open, L, ray) {
      dt = Math.min(dt, .034); time += dt; ft += dt; if (ft > 8.5) { ft = 0; f = (f + 1) % 3; sfx('swoosh2'); }
      const first = time < .1 ? 99 : 2.6;
      root.position.x = damp(root.position.x, mix(L.x ?? 0, 0, open), first, dt); root.position.y = damp(root.position.y, mix(L.y ?? 0, 0, open), first, dt); root.scale.setScalar(damp(root.scale.x, mix(L.s ?? 1, L.so ?? 1.12, open), first, dt));
      root.rotation.y = damp(root.rotation.y, ptr.x * .45, 3, dt); root.rotation.x = damp(root.rotation.x, -ptr.y * .3, 3, dt); root.updateMatrixWorld();
      const live = ray && ptr.on; if (live) { inv.copy(root.matrixWorld).invert(); ro.copy(ray.origin).applyMatrix4(inv); rd.copy(ray.direction).transformDirection(inv); }
      let touched = 0;
      for (let i = 0; i < n; i++) {
        const o = P[i]; target(f === 1 ? order[i] : i, o);
        const k = o.k * 2.6, c = 2 * Math.sqrt(k) * .62;
        o.v.x += ((to.x - o.p.x) * k - o.v.x * c) * dt; o.v.y += ((to.y - o.p.y) * k - o.v.y * c) * dt; o.v.z += ((to.z - o.p.z) * k - o.v.z * c) * dt;
        if (live) { w.copy(o.p).sub(ro); const t0 = w.dot(rd); w.addScaledVector(rd, -t0); const d = w.length(); if (d < .75 && o.p.z > -.6) { o.v.addScaledVector(w.normalize(), (1 - d / .75) * 34 * dt); o.v.z += (1 - d / .75) * 22 * dt; o.spin = Math.min(1, o.spin + dt * 4); if (d < .2) touched++; } }
        o.p.addScaledVector(o.v, dt); o.spin *= Math.exp(-1.6 * dt);
        Q.setFromUnitVectors(Z, nrm); if (o.spin > .02) Q.multiply(qs.setFromAxisAngle(w.set(o.j - .5, 1, .3).normalize(), o.spin * 5)); o.q.slerp(Q, 1 - Math.exp(-6 * dt));
        M.compose(o.p, o.q, S3.setScalar(o.s)); inst[i % T].setMatrixAt(Math.floor(i / T), M);
      }
      inst.forEach(m => { m.instanceMatrix.needsUpdate = true; });
      quiet -= dt; if (touched && ptr.speed > .25 && quiet < 0) { note(Math.floor(Math.random() * 9)); quiet = .13; }
      sun.material.opacity = .7 + Math.sin(time * .8) * .08; motes.rotation.y = time * .02;
    },
  };
}

/* ---------- one stage for both scenes ---------- */
export async function createStage(host, cfg) {
  const canvas = document.createElement('canvas'); canvas.className = 'sl-cv'; host.append(canvas);
  const small = Math.min(innerWidth, innerHeight) < 640;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  const cam = new THREE.PerspectiveCamera(35, 1, .1, 40); cam.position.z = 7;
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
  const pass = new RenderPass(new THREE.Scene(), cam), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .4, .5, .85); composer.addPass(pass); composer.addPass(bloom); composer.addPass(new OutputPass());
  const made = {}, make = id => (made[id] ||= Promise.resolve(id === 'web' ? webScene(cfg) : appsScene(cfg, renderer, small)));
  let S = null, raf = 0, last = 0, open = 0, wantOpen = 0, L = {}, ratio = Math.min(devicePixelRatio || 1, small ? 1.75 : 1.6), slow = 0, frames = 0;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: false, speed: 0 }, ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const layout = id => {
    const w = host.clientWidth, h = host.clientHeight, asp = w / h, H = 2 * Math.tan(cam.fov * Math.PI / 360) * cam.position.z, W = H * asp;
    if (asp < 1) { // on a phone the scene lives in the gap between the text and the cards
      const t = document.querySelector('.sl-t'), c = document.querySelector('.sl-cards'), top = t ? t.offsetTop + t.offsetHeight : h * .48, bot = c?.offsetTop || h * .74;
      const y = (.5 - (top + Math.max(bot, top + 60)) / 2 / h) * H, gap = clamp((bot - top) / h * H, 0, 9);
      return id === 'web' ? { x: .02, y, s: clamp(gap * 1.1 / 2.06, W / 4.6, W / 3.7), so: W / 3.6, yaw: -.36 } : { x: 0, y, s: clamp(gap * 1.25 / 3.4, W / 5.6, W / 4.3), so: W / 3.9 };
    }
    return id === 'web' ? { x: W * .165, y: .62, s: Math.min(1.12, W / 6.8), so: Math.min(1.16, W / 4.6) } : { x: W * .19, y: .52, s: .86, so: 1.08 };
  };
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); composer.setPixelRatio(ratio); composer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); L = layout(cur); };
  let cur = 'web';
  const draw = () => { composer.render(); };
  const tick = ms => {
    raf = requestAnimationFrame(tick); const dt = Math.min((ms - last) / 1000 || .016, .05); last = ms;
    // slow device: lower the resolution, never the motion
    if (++frames > 20) { slow = slow * .95 + (dt > .026 ? .05 : 0); if (slow > .6 && ratio > .8) { ratio = Math.max(.75, ratio * .8); slow = 0; frames = 0; size(); } }
    const px = ptr.x, py = ptr.y; ptr.x = damp(ptr.x, ptr.tx, 7, dt); ptr.y = damp(ptr.y, ptr.ty, 7, dt); ptr.speed = damp(ptr.speed, Math.hypot(ptr.x - px, ptr.y - py) / dt, 8, dt);
    open = damp(open, wantOpen, 3, dt); ray.setFromCamera(ndc.set(ptr.x, ptr.y), cam); S.step(dt, ptr, open, L, ray.ray); draw();
  };
  const at = e => { const r = canvas.getBoundingClientRect(); ptr.tx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); ptr.ty = clamp(1 - (e.clientY - r.top) / r.height * 2, -1, 1); };
  new ResizeObserver(size).observe(host);
  return {
    canvas, get music() { return S?.music; }, warm: id => make(id).then(s => { renderer.compile(s.scene, cam); }),
    async show(id) { cur = id; S = await make(id); renderer.toneMapping = S.tone; pass.scene = S.scene; [bloom.strength, bloom.radius, bloom.threshold] = S.bloom; size(); S.enter(); cancelAnimationFrame(raf); last = performance.now(); frames = 0; raf = requestAnimationFrame(tick); },
    pause(p) { cancelAnimationFrame(raf); if (!p && S) { last = performance.now(); raf = requestAnimationFrame(tick); } },
    stop() { cancelAnimationFrame(raf); raf = 0; }, open(v) { wantOpen = v ? 1 : 0; },
    move(e) { at(e); ptr.on = true; }, leave() { ptr.on = false; ptr.tx = ptr.ty = 0; },
    tap(e) { at(e); ndc.set(ptr.tx, ptr.ty); ray.setFromCamera(ndc, cam); S?.tap(ray.ray); },
    // one finished frame, used to make the still pictures (tools)
    async still(id, lay, n, sec) { cur = id; S = await make(id); renderer.toneMapping = S.tone; pass.scene = S.scene; [bloom.strength, bloom.radius, bloom.threshold] = S.bloom; cancelAnimationFrame(raf); size(); S._l = { ...L, ...lay }; S.still(n, sec); draw(); },
  };
}
