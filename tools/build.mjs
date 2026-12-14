// Static site generator for verghethorn.com — run: node tools/build.mjs
// English at /, Russian at /ru/. Copy: content.mjs (EN) and content.ru.mjs (RU).
import { mkdirSync, writeFileSync, readFileSync, rmSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import * as EN from './content.mjs';
import * as RU from './content.ru.mjs';
import * as AR from './content.ar.mjs';
import { tr } from './i18n.ar.mjs';
import { ARTICLES, ARTICLES_UI } from './articles.mjs';
import { PORTFOLIO, PORTFOLIO_UI } from './portfolio.mjs';
import { BIZ, BIZ_UI, CASE, CONTACT } from './biz.mjs';
import { NAV, HOME, SLIDES } from './imm.mjs';
// Arabic: made from the English copy through the table in i18n.ar.mjs
NAV.ar = tr(NAV.en); HOME.ar = tr(HOME.en); SLIDES.ar = tr(SLIDES.en);
// two-line slide titles read better rebuilt in Arabic word order
{ const T2 = { studio: ['استوديو', 'رقمي'], films: ['أفلام', 'وإعلانات'], reels: ['ريلز', 'تُشاهَد للنهاية'], web: ['مواقع', 'تبيع'], crm: ['أنظمة', 'CRM'], ai: ['مساعدون', 'بالذكاء الاصطناعي'], design: ['هوية', 'وتصميم'] }; SLIDES.ar.s.forEach(x => { if (T2[x.id]) x.t = T2[x.id]; }); }
BIZ.forEach(b => { b.ar = tr(b.en); }); BIZ_UI.ar = tr(BIZ_UI.en); CASE.ar = tr(CASE.en); ARTICLES_UI.ar = tr(ARTICLES_UI.en); PORTFOLIO_UI.ar = tr(PORTFOLIO_UI.en);
PORTFOLIO.forEach(p => Object.values(p).forEach(v => { if (v && typeof v === 'object' && !Array.isArray(v) && 'en' in v) v.ar = tr(v.en); }));
const { SITE } = EN;
const LANGS = [['en', 'English', EN], ['ru', 'Русский', RU], ['ar', 'العربية', AR]];
const IMGL = () => LANG === 'ar' ? 'en' : LANG; // pictures with text exist in English and Russian
const NOAR = p => p.startsWith('/articles/'); // articles are written in English and Russian only
let LANG = 'en', L, FILMS, START, COMMERCIALS, AGENTS, COLLAB, DESIGN, SERVICES;
const HIDDEN = ['crm-china'];
const SHOWN = () => BIZ.filter(b => !HIDDEN.includes(b.slug));
const SHOWN_SVC = () => SERVICES.filter(F => !HIDDEN.includes(F.slug));
const useLang = (code, C) => { LANG = code; ({ L, FILMS, START, COMMERCIALS, AGENTS, COLLAB, DESIGN } = C); SERVICES = [FILMS, COMMERCIALS, AGENTS, COLLAB, DESIGN]; };
useLang('en', EN);
const LUK = { 's-films': 'films', 's-ads': 'commercials', 'p-pottery': 'design', agent: 'agents' };
const PAGE = { films: '/films/', commercials: '/commercials/', agents: '/ai-agents/', collab: '/collaborations/', design: '/product-design/', nature: '/films/', websites: '/websites/', crm: '/crm/', chatbots: '/chatbots/', development: '/development/' };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BUILD_DATE = new Date().toISOString().slice(0, 10);
const hashDir = d => { const h = createHash('sha1'); const walk = p => { for (const f of readdirSync(p).sort()) { const q = join(p, f); statSync(q).isDirectory() ? walk(q) : h.update(readFileSync(q)); } }; walk(join(ROOT, d)); return h.digest('hex').slice(0, 8); };
const V = hashDir('static');
const MV = hashDir('media');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const svg = (d, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${d}</svg>`;

const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const SHEET_DLG = () => `<dialog class="sheet" data-sheet-dlg aria-label="${L.ui.details}">\n  <button type="button" class="sheet-x" data-sheet-close aria-label="${L.close}"><i></i><i></i></button>\n  <div class="sheet-in" data-sheet-body></div>\n</dialog>`;
const ARROW = svg('<path d="M3 12h16M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>');
const SOUND = '<svg class="on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg><svg class="off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>';
const GLYPH = {
  telegram: svg('<path d="M21.5 4.3 2.9 11.5c-1.1.4-1.1 1.6 0 1.9l4.6 1.4 1.8 5.6c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6L23 5.6c.2-1-.6-1.7-1.5-1.3Zm-3.3 3.6-8.4 7.6-.3 3.3-1.3-4.2 10-6.7Z" fill="#fff"/>'),
  whatsapp: svg('<path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.6 7.6c.2-.4.5-.5.8-.5h.6c.2 0 .4.1.5.4l.8 1.9c.1.3 0 .5-.1.7l-.6.7c.6 1.2 1.6 2.2 2.8 2.8l.7-.6c.2-.2.4-.2.7-.1l1.9.8c.3.1.4.3.4.5v.6c0 .3-.2.6-.5.8-.7.4-1.6.6-2.6.2-2.4-.9-4.4-2.9-5.3-5.3-.3-1-.1-1.9.3-2.6Z" fill="#fff"/>'),
  youtube: svg('<rect x="2" y="5" width="20" height="14" rx="4.5" fill="#fff"/><path d="M10 9v6l5.2-3z" fill="#ff0033"/>'),
  instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.3" fill="#fff"/>'),
  tiktok: svg('<path d="M14.5 3v11.6a3.6 3.6 0 1 1-3.6-3.6M14.5 3c.5 2.7 2.4 4.4 5 4.6" fill="none" stroke="#25f4ee" stroke-width="2.4" stroke-linecap="round" transform="translate(-.8 -.6)"/><path d="M14.5 3v11.6a3.6 3.6 0 1 1-3.6-3.6M14.5 3c.5 2.7 2.4 4.4 5 4.6" fill="none" stroke="#fe2c55" stroke-width="2.4" stroke-linecap="round" transform="translate(.8 .6)"/><path d="M14.5 3v11.6a3.6 3.6 0 1 1-3.6-3.6M14.5 3c.5 2.7 2.4 4.4 5 4.6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'),
  email: svg('<rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="#fff" stroke-width="1.8"/><path d="m3.8 7 8.2 6 8.2-6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>'),
};
const V_ = id => `/media/v/${id}`;
const vid = (id, cls = '', pos = '') => `<video class="${cls}"${pos ? ` style="object-position:${pos}"` : ''} src="${V_(id)}.mp4?v=${MV}" poster="${V_(id)}.webp?v=${MV}" muted loop playsinline preload="none" disablepictureinpicture data-auto></video>`;


const SOCIALS = () => [...Object.entries(SITE.social).map(([id, s]) => ({ id, ...s })), { id: 'email', name: L.contact.emailName, handle: SITE.email, href: `mailto:${SITE.email}`, color: '#3d5afe' }];
const HOMEHREF = h => h.startsWith('#') ? `/${h}` : h;
const seoBlock = S => S ? `<section class="seo" aria-label="${esc(S.h)}"><div class="wrap"><h2>${S.h}</h2>${S.p.map(x => `<p>${x}</p>`).join('')}</div></section>` : '';
const ORG = () => ({ '@type': 'Organization', name: 'VERGHÉTHORN', url: SITE.url + '/', email: SITE.email, logo: `${SITE.url}/static/apple-touch-icon.png`, sameAs: Object.values(SITE.social).map(s => s.href) });
const crumbs = (...items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${path}` })) });
function gnav(sub = false) {
  return `<header class="gn${sub ? ' gn-sub' : ''}" data-gn>
  <nav class="gn-in" aria-label="${L.ui.main}">
    <a class="wm" href="/" aria-label="${L.ui.homeLabel}">VERGH<i>É</i>THORN</a>
    <ul class="gn-l" id="gn-menu"><li class="gn-home"><a href="/">${L.ui.home}</a></li>${NAV[LANG].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="/contact/">${L.ui.contact}</a></li><li class="gn-cta"><a href="/start/">${L.ui.start}</a></li></ul>
    <div class="lang" data-lang-wrap><button class="lang-b" type="button" data-lang-btn aria-haspopup="true" aria-expanded="false" aria-label="${L.ui.lang}"><span>${LANG.toUpperCase()}</span></button><div class="lang-m" data-lang-menu hidden>${LANGS.map(([c, n]) => `<a data-lang="${c}" lang="${c}"${c === LANG ? ' aria-current="true"' : ''}>${n}</a>`).join('')}</div></div>
    <button class="snd" type="button" data-sound aria-pressed="true" aria-label="${L.soundOff}" data-on="${L.soundOff}" data-off="${L.soundOn}">${SOUND}</button>
    <button class="burger" type="button" data-burger aria-expanded="false" aria-controls="gn-menu" aria-label="${L.menu}"><i></i><i></i></button>
  </nav>
  <script>(function(){var p=location.pathname.replace(/^\\/ru\\//,'/');document.querySelectorAll('.gn-l a').forEach(function(a){var h=a.getAttribute('href').replace(/^\\/ru\\//,'/');if(h!=='/'&&p.indexOf(h)===0)a.setAttribute('aria-current','page')});var g=document.currentScript.parentNode,f=function(){g.classList.toggle('solid',scrollY>40)};addEventListener('scroll',f,{passive:true});f()})()</script>
</header>`;
}

// Contact-click notice → owner's Telegram (anonymous: which link, which page). See site-click function.
const CLICK_JS = `<script>
document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a) return; const h = a.href;
  const k = /instagram\\.com/.test(h) ? 'instagram' : /youtube\\.com|youtu\\.be/.test(h) ? 'youtube' : /tiktok\\.com/.test(h) ? 'tiktok' : /^mailto:/.test(h) ? 'email' : /t\\.me\\//.test(h) ? 'telegram' : /wa\\.me\\//.test(h) ? 'whatsapp' : '';
  if (!k) return; const b = JSON.stringify({ kind: k, page: location.href });
  try { navigator.sendBeacon('${CONTACT.click}', new Blob([b], { type: 'text/plain' })) || fetch('${CONTACT.click}', { method: 'POST', body: b, keepalive: true, mode: 'no-cors' }); } catch (_) {}
}, { capture: true });
</script>`;
function footer(sub = false) {
  const href = k => PAGE[k];
  const socials = SOCIALS();
  return `<footer class="ft">
  <div class="wrap">
    <p class="ft-note">${L.footNote}</p>
    <div class="ft-cols">${L.footCols.map(([h, ls]) => `<div><h3>${h}</h3><ul>${ls.map(([k, x]) => `<li><a href="${href(k)}">${x}</a></li>`).join('')}</ul></div>`).join('')}
      <div><h3>${L.ui.contact}</h3><ul><li><a href="/start/">${L.ui.start}</a></li>${socials.map(s => `<li><a href="${s.href}"${s.id === 'email' ? '' : ' rel="me noopener"'}>${s.name}</a></li>`).join('')}</ul></div></div>
    <p class="ft-lang">${LANGS.map(([c, n]) => `<a data-lang="${c}" lang="${c}"${c === LANG ? ' aria-current="true"' : ''}>${n}</a>`).join('<span aria-hidden="true">·</span>')}<span class="ft-sep" aria-hidden="true"></span><a href="/articles/">${L.ui.articles}</a><span aria-hidden="true">·</span><a href="/development/">${BIZ_UI[LANG].hub}</a></p>
    <p class="ft-lang ft-biz">${SHOWN().map(b => `<a href="/${b.slug}/">${b[LANG].name}</a>`).join('<span aria-hidden="true">·</span>')}</p>
    <p class="ft-b"><span>Copyright © ${new Date().getFullYear()} VERGHÉTHORN. ${L.ui.rights}</span><a href="mailto:${SITE.email}">${SITE.email}</a></p>
  </div>
</footer>
${CLICK_JS}`;
}

function head({ title, desc, path, noindex = false, refresh = '', og = '/media/og.jpg', ld = '' }) {
  return `<!doctype html>
<html lang="${LANG}"${LANG === 'ar' ? ' dir="rtl"' : ''} class="imm">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${refresh}${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE.url}${path}">\n<!--ALT-->`}

<meta name="theme-color" content="#ffffff">
${SITE.verify.google ? `<meta name="google-site-verification" content="${SITE.verify.google}">\n` : ''}${SITE.verify.yandex ? `<meta name="yandex-verification" content="${SITE.verify.yandex}">\n` : ''}${SITE.verify.bing ? `<meta name="msvalidate.01" content="${SITE.verify.bing}">\n` : ''}<meta property="og:locale" content="${{ ru: 'ru_RU', ar: 'ar_SA' }[LANG] || 'en_US'}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="VERGHÉTHORN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE.url}${path}">
<meta property="og:image" content="${SITE.url}${og}?v=${MV}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/static/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" type="image/png" sizes="180x180">
<link rel="apple-touch-icon" href="/static/apple-touch-icon.png">
<script>
// First visit: Saudi Arabia → Arabic, CIS countries → Russian, everywhere else → English (by the device's time zone).
// A link to a Russian or Arabic page opens as it is. A language the visitor picks in the menu is remembered and wins.
(function(){try{var p=location.pathname,m=p.match(/^\\/(ru|ar)(\\/.*)$/),cur=m?m[1]:'en',base=m?m[2]:p,pick=localStorage.getItem('vt-lang');
if(pick&&pick!=='en'&&pick!=='ru'&&pick!=='ar')pick=null;
var tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||'');
var want=pick||(tz==='Asia/Riyadh'?'ar':/^(Europe\\/(Moscow|Kaliningrad|Samara|Volgograd|Saratov|Ulyanovsk|Astrakhan|Kirov|Minsk|Chisinau)|Asia\\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr|Almaty|Qostanay|Aqtobe|Aqtau|Atyrau|Oral|Qyzylorda|Tashkent|Samarkand|Bishkek|Dushanbe|Ashgabat|Baku|Yerevan))$/.test(tz)?'ru':'en');
if(want==='ar'&&/^\\/articles\\//.test(base))want='en';
if(want!==cur&&(pick||cur==='en')&&!/bot|crawl|spider/i.test(navigator.userAgent))location.replace((want==='en'?'':'/'+want)+base+location.search+location.hash);
}catch(e){}})();
</script>
<script>document.documentElement.classList.add('js')</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Inter+Tight:wght@200;300;400;500&family=Oswald:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/static/css/site.css?v=${V}">
<link rel="stylesheet" href="/static/css/imm.css?v=${V}">${LANG === 'ar' ? '\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@300..700&display=swap">' : ''}
${[].concat(ld || []).map(x => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
</head>`;
}

const slHeader = cur => `<header class="sl-h">
  <a class="sl-logo" href="/" aria-label="${L.ui.homeLabel}"><i aria-hidden="true">V</i><span>VERGH<em>É</em>THORN</span></a>
  <nav class="sl-nav" id="sl-menu" aria-label="${L.ui.main}"><a href="/"${cur === '/' ? ' aria-current="page"' : ''}>${L.ui.home}</a>${NAV[LANG].map(([h, t]) => `<a href="${h}"${cur === h ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a href="/contact/"${cur === '/contact/' ? ' aria-current="page"' : ''}>${L.ui.contact}</a><a href="/start/" class="sl-nav-cta">${L.ui.start}</a></nav>
  <div class="lang" data-lang-wrap><button class="lang-b" type="button" data-lang-btn aria-haspopup="true" aria-expanded="false" aria-label="${L.ui.lang}"><span>${LANG.toUpperCase()}</span></button><div class="lang-m" data-lang-menu hidden>${LANGS.map(([c, n]) => `<a data-lang="${c}" lang="${c}"${c === LANG ? ' aria-current="true"' : ''}>${n}</a>`).join('')}</div></div>
  <button class="snd" type="button" data-sound aria-pressed="true" aria-label="${L.soundOff}" data-on="${L.soundOff}" data-off="${L.soundOn}">${SOUND}</button>
  <button class="sl-burger" type="button" aria-expanded="false" aria-controls="sl-menu" aria-label="${L.menu}"><i></i><i></i></button>
  <script>(function(){var h=document.currentScript.parentNode,b=h.querySelector('.sl-burger'),set=function(on){h.classList.toggle('open',on);b.setAttribute('aria-expanded',String(on));document.documentElement.style.overflow=on?'hidden':''};b.addEventListener('click',function(){set(!h.classList.contains('open'))});h.querySelectorAll('.sl-nav a').forEach(function(a){a.addEventListener('click',function(){set(false)})});addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open')){set(false);b.focus()}});matchMedia('(min-width: 900px)').addEventListener('change',function(m){if(m.matches)set(false)})})()</script>
</header>`;

function homeImm() {
  const S = SLIDES[LANG], chat = L.agents.chat;
  const jsonld = { '@context': 'https://schema.org', ...ORG(), description: L.desc, areaServed: 'Worldwide', knowsLanguage: ['en', 'ru', 'ar'], makesOffer: SHOWN_SVC().map(F => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: F.name, description: F.desc, url: `${SITE.url}/${F.slug}/` } })) };
  const IMG = (id, s) => `/media/s/${id}-${s}.webp?v=${MV}`;
  const studio = [...SHOWN_SVC().map(F => [`/${F.slug}/`, F.name]), ...SHOWN().map(B => [`/${B.slug}/`, B[LANG].name])];
  const s0 = S.s[0];
  const TG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 4.3 2.9 11.5c-1.1.4-1.1 1.6 0 1.9l4.6 1.4 1.8 5.6c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6L23 5.6c.2-1-.6-1.7-1.5-1.3Zm-3.3 3.6-8.4 7.6-.3 3.3-1.3-4.2 10-6.7Z" fill="currentColor"/></svg>`;
  const ARR = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6'}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const cfg = { v: MV, tg: CONTACT.tg, s: S.s.map(x => ({ id: x.id, k: x.k, t: x.t, p: x.p, href: x.href, talk: !!x.talk })), discover: S.discover, talk: S.talk, snd: ['whoosh', 'hit', 'shutter', 'typing', 'chime', 'shimmer', 'ding'] };
  return `${head({ title: L.title, desc: L.desc, path: '/' })}
<body class="sl-home">
<a class="skip" href="#main">${L.skip}</a>
${slHeader('/')}
<main id="main">
<section class="sl" data-sl aria-roledescription="carousel" aria-label="VERGHÉTHORN">
  <div class="sl-bg" data-bg><div class="sl-b on" style="background-image:image-set(url('${IMG(s0.id, 2560)}') 1x, url('${IMG(s0.id, 3840)}') 2x);--m:url('${IMG(s0.id, 'm')}')"></div></div>
  <div class="sl-shade" aria-hidden="true"></div>
  <div class="sl-t" data-text aria-live="polite">
    <i class="sl-bar" aria-hidden="true"></i>
    <p class="sl-k"><span data-k>${s0.k}</span></p>
    <h1 class="sl-title" data-title>${s0.t.map(x => `<span class="tl"><b>${x}</b></span>`).join('')}</h1>
    <p class="sl-p"><span data-p>${s0.p}</span></p>
    <p class="sl-act"><a class="sl-round" href="${CONTACT.tg}" target="_blank" rel="noopener" aria-label="${S.write}" data-snd>${TG}</a><a class="sl-pill" href="${s0.href}" data-href data-snd><span data-disc>${S.discover}</span></a></p>
  </div>
  <ol class="sl-cards" data-cards>${S.s.map((x, i) => `<li data-card="${i}"${i === 0 ? ' class="cur"' : ''}><button type="button" aria-label="${esc(x.card)}" data-snd><img src="${IMG(x.id, 'card')}" alt="" width="600" height="840" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async"><span class="c-k">${x.k}</span><b class="c-t">${x.card}</b></button></li>`).join('')}</ol>
  <div class="sl-ctrl">
    <button type="button" class="sl-arr" data-prev aria-label="${S.prev}" data-snd>${ARR(0)}</button>
    <button type="button" class="sl-arr" data-next aria-label="${S.next}" data-snd>${ARR(1)}</button>
    <span class="sl-prog" aria-hidden="true"><i data-prog></i></span>
    <span class="sl-num" aria-hidden="true"><b data-num>01</b></span>
  </div>
  <div class="sr">${S.s.map((x, i) => `<section id="s${i + 1}"><h2>${x.k} — ${x.t.join(' ')}</h2><p>${x.p}</p><a href="${x.href}">${S.discover}: ${x.card}</a></section>`).join('')}</div>
</section>
<nav class="x-all" aria-label="${S.all}" id="s7"><p class="x-kick">${S.all}</p><ul>${studio.map(([h, t]) => `<li><a href="${h}" data-snd>${t}</a></li>`).join('')}</ul></nav>
${seoBlock(L.seo)}
</main>
${footer()}

<script type="application/json" id="sl-cfg">${JSON.stringify(cfg)}</script>
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<script type="module" src="/static/js/slides.js?v=${V}"></script>
</body>
</html>
`;
}

function servicePage(F) {
  const H = F.hero, go = `/start/?s=${F.kind}`;
  const media = id => id.startsWith('img:') ? `<img src="${id.slice(4)}?v=${MV}" alt="" loading="lazy">` : vid(id);
  const plus = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  return `${head({ title: F.title, desc: F.desc, path: `/${F.slug}/`, og: `/media/og/${F.slug}.jpg`, ld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: F.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }, { '@context': 'https://schema.org', '@type': 'Service', name: F.name, serviceType: F.title.split(' | ')[0], description: F.desc, url: `${SITE.url}/${F.slug}/`, areaServed: 'Worldwide', provider: ORG() }, crumbs([L.ui.home, '/'], [F.name, `/${F.slug}/`])] })}
<body class="sub">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<nav class="ln" aria-label="${F.name}" data-ln>
  <div class="ln-in">
    <a class="ln-t" href="#overview">${F.name}</a>
    <ul class="ln-l">${F.local.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
    <a class="pill ln-b" href="${go}">${F.cta}</a>
  </div>
</nav>

<main id="main">
<section class="fh" id="overview" aria-labelledby="fh-h">
  <div class="fh-txt wrap">
    <p class="fh-eb rv">${H.eyebrow}</p>
    <h1 id="fh-h" class="rv" style="--d:80ms">${H.h1}</h1>
    <p class="fh-sub rv" style="--d:160ms">${H.sub}</p>
    <p class="ctas rv" style="--d:240ms">${F.reel ? `<button type="button" class="pill" data-film-reel>${H.a}</button>` : `<a class="pill" href="${H.aHref}">${H.a}</a>`}<a class="pill ol" href="${go}">${H.b}</a></p>
  </div>
  <div class="fh-media">${media(F.heroMedia)}</div>
</section>

<section class="fstmt" aria-label="${L.ui.about}">
  <p class="fstmt-t wrap" data-words>${F.statement.split(' ').map(w => `<span>${esc(w)}</span>`).join(' ')}</p>
</section>

<section class="sec" id="how" aria-labelledby="how-h">
  <div class="sec-h wrap center"><h2 id="how-h">${F.how.h2}</h2><p class="sub">${F.how.sub}</p></div>
  <ol class="how wrap">${F.how.steps.map(([t, d], i) => `<li class="rv" style="--d:${i * 90}ms"><span class="how-n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</section>

<section class="sec gray" aria-labelledby="get-h">
  <div class="sec-h wrap"><h2 id="get-h">${F.get.h2}</h2></div>
  <ul class="get wrap">${F.get.items.map(([t, d], i) => `<li class="rv" style="--d:${i * 70}ms"><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
</section>

<section class="sec" id="faq" aria-labelledby="faq-h">
  <div class="sec-h wrap"><h2 id="faq-h">${F.faq.h2}</h2></div>
  <div class="faq wrap">${F.faq.items.map(([q, a]) => `<details><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join('')}</div>
</section>

${seoBlock(F.seo)}

<section class="tile hero dark fend" aria-labelledby="end-h">
  <div class="t-txt"><h2 id="end-h">${F.end.h2}</h2><p class="ctas"><a class="pill" href="${go}">${F.end.a}</a><a class="pill ol" href="${SITE.social.telegram.href}" rel="noopener">${F.end.b}</a></p></div>
  <div class="t-media">${media(F.endMedia)}</div>
</section>
</main>

${footer(true)}

${F.reel ? `<dialog class="reel" data-reel-dlg aria-label="${H.a}">
  <button type="button" class="reel-x" data-reel-close aria-label="${L.close}"><i></i><i></i></button>
  <div class="reel-in"><video playsinline controls preload="none" data-reel-v data-src="/media/r/${F.reel}.mp4?v=${MV}"></video></div>
</dialog>` : ''}
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}

function startPage() {
  const S = START;
  const opt = (step, [val, t, d]) => `<label class="opt"><input type="radio" name="${step}" value="${esc(t || val)}" data-key="${esc(val)}"><span><b>${t || val}</b>${d ? `<small>${d}</small>` : ''}</span></label>`;
  return `${head({ title: S.title, desc: S.desc, path: '/start/', og: '/media/og/start.jpg' })}
<body class="sub start">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main" class="st wrap">
  <header class="st-h"><h1>${S.h1}</h1><p class="sub">${S.sub}</p></header>
  <form class="st-f" data-start novalidate>
    ${S.steps.map((st, i) => `<fieldset class="st-s rv"><legend><span>${i + 1}</span>${st.h}</legend><div class="opts${st.id === 'kind' ? ' big' : ''}">${st.opts.map(o => opt(st.id, o)).join('')}</div></fieldset>`).join('')}
    <fieldset class="st-s rv"><legend><span>${S.steps.length + 1}</span>${S.idea.h}</legend><textarea name="idea" rows="5" placeholder="${esc(S.idea.ph)}" maxlength="2000"></textarea></fieldset>
    <fieldset class="st-s rv"><legend><span>${S.steps.length + 2}</span>${S.you.h}</legend>
      <label class="fld"><span>${S.you.name}</span><input name="name" autocomplete="name"></label>
      <label class="fld"><span>${S.you.contact}</span><input name="contact" autocomplete="email" required></label>
    </fieldset>
    <div class="st-send"><p class="st-err" data-err hidden>${S.need}</p><button type="submit" class="pill big" data-send>${S.send}</button><p class="st-note">${S.note}</p></div>
  </form>
  <section class="st-done" data-done hidden tabindex="-1"><span class="st-ok" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><h2>${S.done.h}</h2><p>${S.done.p}</p><p class="ctas"><a class="pill" href="/">${S.done.home}</a></p></section>
  <section class="st-done" data-fail hidden tabindex="-1"><h2>${S.fail.h}</h2><p>${S.fail.p}</p><p class="ctas"><a class="pill" data-mail href="mailto:${SITE.email}">${S.fail.mail}</a><button type="button" class="pill ol" data-copy>${S.fail.copy}</button></p><pre class="st-copy" data-text></pre></section>
</main>
${footer(true)}
<script type="application/json" id="start-cfg">${JSON.stringify({ mail: SITE.email, subject: S.subject, sending: S.sending, copied: S.fail.copied })}</script>
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}

const NEWEST = () => [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
const AIMG = a => (a.img.startsWith('/') ? a.img : `${V_(a.img)}.webp`) + `?v=${MV}`;
const words = h => h.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const fmtDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString({ ru: 'ru-RU', ar: 'ar-u-ca-gregory-nu-latn' }[LANG] || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const acard = a => { const T = a[LANG]; return `<a class="ac rv" href="/articles/${a.slug}/"><span class="ac-img"><img src="${AIMG(a)}" alt="" loading="lazy" decoding="async"></span><span class="ac-t"><b>${T.title}</b><small>${T.desc}</small><em>${ARTICLES_UI[LANG].read} ${ARROW}</em></span></a>`; };
function articlesIndex() {
  const U = ARTICLES_UI[LANG];
  const ld = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: U.h1, url: `${SITE.url}/articles/`, inLanguage: LANG, hasPart: ARTICLES.map(a => ({ '@type': 'Article', headline: a[LANG].title, url: `${SITE.url}/articles/${a.slug}/` })) }, crumbs([L.ui.home, '/'], [U.h1, '/articles/'])];
  return `${head({ title: U.title, desc: U.desc, path: '/articles/', ld })}
<body class="sub arts">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main" class="art-list wrap">
  <header class="st-h"><h1>${U.h1}</h1><p class="sub">${U.sub}</p></header>
  <div class="ac-grid">${NEWEST().map(acard).join('')}</div>
</main>
${footer(true)}
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}
function articlePage(a) {
  const U = ARTICLES_UI[LANG], T = a[LANG], path = `/articles/${a.slug}/`, svc = Object.keys(PAGE).find(k => k === a.page);
  const min = Math.max(2, Math.round(words(T.body) / 200));
  const ld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: T.title, description: T.desc, inLanguage: LANG, datePublished: a.date, dateModified: a.date, image: `${SITE.url}${AIMG(a).split('?')[0]}`, mainEntityOfPage: `${SITE.url}${path}`, url: `${SITE.url}${path}`, author: { '@type': 'Organization', name: 'VERGHÉTHORN', url: SITE.url + '/' }, publisher: ORG() }, crumbs([L.ui.home, '/'], [U.h1, '/articles/'], [T.title, path])];
  const others = NEWEST().filter(x => x !== a).slice(0, 3);
  return `${head({ title: `${T.title} | VERGHÉTHORN`, desc: T.desc, path, og: `/media/og/${PAGE[svc].slice(1, -1)}.jpg`, ld })}
<body class="sub arts">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main">
  <article class="art wrap">
    <p class="art-k"><a href="/articles/">${U.h1}</a> · <time datetime="${a.date}">${fmtDate(a.date)}</time> · ${min} ${U.min}</p>
    <h1>${T.title}</h1>
    <p class="art-lead">${T.desc}</p>
    <figure class="art-img"><img src="${AIMG(a)}" alt="" decoding="async" fetchpriority="high"></figure>
    <div class="art-body">${T.body}</div>
    ${a.yt ? `<figure class="art-yt"><button type="button" class="yt" data-yt="${esc(a.yt)}" aria-label="${U.watch}"><img src="https://i.ytimg.com/vi/${esc(a.yt)}/hqdefault.jpg" alt="" loading="lazy"><span aria-hidden="true">▶</span></button><figcaption><a href="https://www.youtube.com/watch?v=${esc(a.yt)}" target="_blank" rel="noopener">${U.watch} — YouTube</a></figcaption></figure>` : ''}
    ${a.sources && a.sources.length ? `<aside class="art-src"><h2>${U.src}</h2><ul>${a.sources.map(([t, u]) => `<li><a href="${esc(u)}" rel="noopener nofollow" target="_blank">${t}</a></li>`).join('')}</ul></aside>` : ''}
    <p class="art-follow">${U.follow} ${Object.entries(SITE.social).map(([, s]) => `<a href="${s.href}" rel="noopener me" target="_blank">${s.name}</a>`).join(' · ')}</p>
    <aside class="art-cta"><h2>${U.cta.h}</h2><p>${U.cta.p}</p><p class="ctas"><a class="pill" href="/start/">${U.cta.a}</a><a class="lnk" href="${PAGE[svc]}">${U.cta.b} ›</a></p></aside>
  </article>
  <section class="art-more wrap"><h2>${U.more}</h2><div class="ac-grid">${others.map(acard).join('')}</div></section>
</main>
${footer(true)}
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}

function portfolioPage() {
  const U = PORTFOLIO_UI[LANG];
  const img = (p, n) => `/media/pf/${p.id}-${n}-${IMGL()}.jpg?v=${MV}`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: U.h1, url: `${SITE.url}/portfolio/`, inLanguage: LANG, hasPart: PORTFOLIO.map(p => ({ '@type': 'CreativeWork', name: p.name })) }, crumbs([L.ui.home, '/'], [U.h1, '/portfolio/'])];
  const item = (p, i) => `<article class="pf-p rv" id="${p.id}">
    <div class="pf-cover"><img src="${img(p, 1)}" alt="${esc(p.name)}" width="1600" height="900" ${i ? 'loading="lazy" ' : 'fetchpriority="high" '}decoding="async"></div>
    <div class="pf-body">
      <p class="pf-n">${String(i + 1).padStart(2, '0')} <span>${U.of} ${String(PORTFOLIO.length).padStart(2, '0')}</span></p>
      <h2>${p.name}</h2>
      <p class="pf-cat">${p.cat[LANG]}</p>
      <p class="pf-lead">${p.lead[LANG]}</p>
      <ul class="pf-pts">${p.points[LANG].map(x => `<li>${x}</li>`).join('')}</ul>
      <p class="pf-st">${p.status[LANG]}</p>
      <p class="ctas"><button type="button" class="pill ol pf-more" data-pf="${p.id}">${U.more}</button></p>
    </div>
    <div class="pf-gal" data-pf-gal="${p.id}" hidden>${[1, 2, 3].map(n => `<button type="button" data-pf-img="${img(p, n)}"><img src="${img(p, n)}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>
  </article>`;
  return `${head({ title: U.title, desc: U.desc, path: '/portfolio/', og: '/media/pf/expo-1-en.jpg', ld })}
<body class="sub pf">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main">
  <header class="st-h wrap pf-h"><h1>${U.h1}</h1><p class="sub">${U.sub}</p>
    <nav class="pf-idx" aria-label="${U.h1}">${PORTFOLIO.map(p => `<a href="#${p.id}">${p.name}</a>`).join('')}</nav></header>
  <div class="pf-list wrap">${PORTFOLIO.map(item).join('')}</div>
  <aside class="art-cta wrap pf-cta"><h2>${U.cta.h}</h2><p>${U.cta.p}</p><p class="ctas"><a class="pill" href="/start/">${U.cta.a}</a></p></aside>
</main>
<dialog class="pf-lb" data-pf-lb aria-label="${esc(U.more)}"><button type="button" class="sheet-x" data-pf-close aria-label="${L.close}"><i></i><i></i></button><img alt="" data-pf-lbimg></dialog>
${footer(true)}
<script>
document.addEventListener('click', e => {
  const m = e.target.closest('[data-pf]'); if (m) { const g = document.querySelector('[data-pf-gal="' + m.dataset.pf + '"]'); g.hidden = !g.hidden; m.setAttribute('aria-expanded', String(!g.hidden)); return; }
  const b = e.target.closest('[data-pf-img]'); const d = document.querySelector('[data-pf-lb]');
  if (b) { d.querySelector('[data-pf-lbimg]').src = b.dataset.pfImg; d.showModal(); return; }
  if (e.target.closest('[data-pf-close]') || e.target === d) d.close();
});
</script>
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}


// Development services: /development/ hub, /crm/, /crm-china/, /websites/, /chatbots/, /cases/hermes-crm/ (tools/biz.mjs)
const fmtRub = n => n.toLocaleString(LANG === 'ru' ? 'ru-RU' : 'en-US').replace(/,/g, LANG === 'ru' ? ' ' : ',');
const bzImg = id => (id.startsWith('/') ? id : `/media/pf/${id}-${IMGL()}.jpg`) + `?v=${MV}`;
const bzSections = secs => secs.map(x => `<h2>${x.h}</h2>${(x.p || []).map(t => `<p>${t}</p>`).join('')}${x.list ? `<ul>${x.list.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}`).join('');
const bzFacts = (U, f) => `<dl class="bz-facts" aria-label="${U.facts}">${f.filter(([, v]) => !/\$\d/.test(v)).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const bzOthers = (U, cur) => `<nav class="bz-also" aria-label="${U.also}"><h2>${U.also}</h2><ul>${SHOWN().filter(b => b.slug !== cur).map(b => `<li><a href="/${b.slug}/">${b[LANG].name}</a></li>`).join('')}<li><a href="/${CASE.slug}/">${U.case}: Hermes CRM</a></li><li><a href="/portfolio/">${PORTFOLIO_UI[LANG].nav}</a></li></ul></nav>`;
const bzContact = (U, svc) => { const C = U.c, wa = `${CONTACT.wa}?text=${encodeURIComponent(C.waText + (svc ? ': ' + svc : ''))}`;
  return `<section class="bz-c" id="contact" aria-labelledby="bzc-h"><h2 id="bzc-h">${C.h}</h2><p>${C.p}</p>
  <p class="bz-msg"><a class="pill bz-tg" href="${CONTACT.tg}" target="_blank" rel="noopener">${C.tg}</a><a class="pill ol bz-wa" href="${wa}" target="_blank" rel="noopener">${C.wa}</a></p>
  <p class="bz-or">${C.or}</p>
  <form class="bz-form" data-bz-lead novalidate>
    <label><span>${C.svc}</span><select name="service">${BIZ.map(b => `<option${b[LANG].name === svc ? ' selected' : ''}>${b[LANG].name}</option>`).join('')}<option>${C.other}</option></select></label>
    <label><span>${C.msg}</span><textarea name="message" rows="3" maxlength="2000" placeholder="${esc(C.msgPh)}"></textarea></label>
    <div class="bz-row"><label><span>${C.name}</span><input name="name" maxlength="120" autocomplete="name"></label><label><span>${C.contact}</span><input name="contact" maxlength="200" required autocomplete="email"></label></div>
    <label class="bz-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    <p class="bz-err" data-bz-err hidden role="alert"></p>
    <button class="pill" type="submit" data-bz-send>${C.send}</button>
  </form>
  <p class="bz-ok" data-bz-ok hidden tabindex="-1" role="status">${C.ok}</p>
  <script type="application/json" id="bz-cfg">${JSON.stringify({ lead: CONTACT.lead, mail: SITE.email, sending: C.sending, need: C.need, err: C.err })}</script>
</section>`; };
const BZ_JS = `<script>
(() => { const f = document.querySelector('[data-bz-lead]'); if (!f) return; const cfg = JSON.parse(document.getElementById('bz-cfg').textContent);
  const err = f.querySelector('[data-bz-err]'), btn = f.querySelector('[data-bz-send]'), ok = document.querySelector('[data-bz-ok]');
  f.addEventListener('submit', async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f)); d.page = location.href;
    if (!String(d.contact || '').trim()) { err.textContent = cfg.need; err.hidden = false; f.contact.focus(); return; }
    err.hidden = true; btn.disabled = true; const label = btn.textContent; btn.textContent = cfg.sending;
    const tg = fetch(cfg.lead, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }).then(r => r.json()).then(j => j.ok === true).catch(() => false);
    const mail = d.website ? Promise.resolve(false) : fetch('https://formsubmit.co/ajax/' + cfg.mail, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: '⭐ Заявка с сайта — ' + d.service, _template: 'table', _captcha: 'false', Service: d.service, Task: d.message || '—', Name: d.name || '—', Contact: d.contact, Page: d.page }) }).then(r => r.ok).catch(() => false);
    const [a, b] = await Promise.all([tg, mail]);
    if (a || b) { f.hidden = true; ok.hidden = false; ok.focus(); }
    else { err.innerHTML = ''; err.append(cfg.err + ' '); const m = document.createElement('a'); m.href = 'mailto:' + cfg.mail; m.textContent = cfg.mail; err.append(m); err.hidden = false; }
    btn.disabled = false; btn.textContent = label; });
})();
</script>`;
function bizPage(B) {
  const U = BIZ_UI[LANG], T = B[LANG], path = `/${B.slug}/`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Service', name: T.name, serviceType: T.name, description: T.desc, url: `${SITE.url}${path}`, areaServed: [{ '@type': 'Country', name: 'Russia' }, 'Worldwide'], availableLanguage: ['ru', 'en', 'zh'], provider: ORG(),
      offers: T.prices.map(([n, p]) => ({ '@type': 'Offer', name: n, priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: p, priceCurrency: 'USD' } })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: T.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    crumbs([L.ui.home, '/'], [U.hub, '/development/'], [T.name, path]),
  ];
  return `${head({ title: T.title, desc: T.desc, path, og: `/media/og/${B.slug}.jpg`, ld })}
<body class="sub arts bz">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main">
  <article class="art wrap">
    <p class="art-k"><a href="/development/">${U.hub}</a> · ${U.updated} <time datetime="${BUILD_DATE}">${fmtDate(BUILD_DATE)}</time></p>
    <h1>${T.h1}</h1>
    <p class="art-lead">${T.lead}</p>
    ${bzFacts(U, T.facts)}
    <p class="ctas"><a class="pill" href="#contact">${U.start}</a>${T.caseLink ? `<a class="pill ol" href="/${CASE.slug}/">${U.see}</a>` : ''}</p>
    <figure class="art-img"><img src="${bzImg(B.img)}" alt="${esc(T.name)}" width="1600" height="900" decoding="async" fetchpriority="high"></figure>
    <div class="art-body">${bzSections(T.sections)}
      <h2>${U.steps}</h2><ol>${T.steps.map(([t, d]) => `<li><b>${t}.</b> ${d}</li>`).join('')}</ol>
    </div>
    <section class="bz-faq" aria-labelledby="faq-h"><h2 id="faq-h">${U.faq}</h2><div class="faq">${T.faq.map(([q, a]) => `<details><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join('')}</div></section>
    ${bzContact(U, T.name)}
    ${bzOthers(U, B.slug)}
  </article>
</main>
${footer(true)}
${BZ_JS}
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}
function casePage() {
  const U = BIZ_UI[LANG], T = CASE[LANG], path = `/${CASE.slug}/`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: T.h1, description: T.desc, inLanguage: LANG, datePublished: '2026-11-29', dateModified: BUILD_DATE, image: `${SITE.url}/media/pf/${CASE.img[0]}-${IMGL()}.jpg`, url: `${SITE.url}${path}`, mainEntityOfPage: `${SITE.url}${path}`, author: ORG(), publisher: ORG(), about: { '@type': 'SoftwareApplication', name: 'Hermes CRM', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: ['ru', 'zh'] } }, crumbs([L.ui.home, '/'], [U.hub, '/development/'], [U.case + ': Hermes CRM', path])];
  return `${head({ title: T.title, desc: T.desc, path, og: '/media/og/cases/hermes-crm.jpg', ld })}
<body class="sub arts bz">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main">
  <article class="art wrap">
    <p class="art-k"><a href="/development/">${U.hub}</a> · ${U.case}</p>
    <h1>${T.h1}</h1>
    <p class="art-lead">${T.lead}</p>
    ${bzFacts(U, T.facts)}
    <figure class="art-img"><img src="${bzImg(CASE.img[0])}" alt="Hermes CRM" width="1600" height="900" decoding="async" fetchpriority="high"></figure>
    <div class="art-body">${bzSections(T.sections.slice(0, 2))}
      <figure class="art-img"><img src="${bzImg(CASE.img[1])}" alt="Hermes CRM" width="1600" height="900" loading="lazy" decoding="async"></figure>
      ${bzSections(T.sections.slice(2))}
      <figure class="art-img"><img src="${bzImg(CASE.img[2])}" alt="Hermes CRM" width="1600" height="900" loading="lazy" decoding="async"></figure>
    </div>
    ${bzContact(U, BIZ.find(b => b.slug === 'crm-china')[LANG].name)}
    ${bzOthers(U, '')}
  </article>
</main>
${footer(true)}
${BZ_JS}
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}
const priceBlock = B => { const U = BIZ_UI[LANG], T = B[LANG]; return `<section class="sec pr-blk" aria-labelledby="pr-${B.slug}"><div class="wrap pr-in">
  <h2 id="pr-${B.slug}">${T.name}</h2>
  <table class="bz-price"><tbody>${T.prices.map(([n, p]) => `<tr><th scope="row">${n}</th><td>${U.from} $${fmtRub(p)}</td></tr>`).join('')}</tbody></table>
  <p class="pr-more"><a class="lnk" href="/${B.slug}/">${PR[LANG].more} ›</a></p></div></section>`; };
const PR = {
  en: { title: 'Prices: websites, CRM, chatbots, AI assistants, films and reels | VERGHÉTHORN', desc: 'VERGHÉTHORN prices in US dollars: websites from $250, CRM from $600, chatbots from $120, AI assistants from $400. Films and reels are quoted per project.', h1: 'Our prices', sub: 'Starting prices in US dollars. The exact price depends on the task — we send it in writing before work starts.', more: 'Details', see: 'See prices', film: 'Films, ads and reels', filmP: 'Every film and reel is different: length, locations, characters, music. Tell us the idea — we send the price within one working day.', filmA: 'Get a quote' },
  ru: { title: 'Цены: сайты, CRM, чат-боты, AI-ассистенты, фильмы и рилсы | VERGHÉTHORN', desc: 'Цены VERGHÉTHORN в долларах США: сайты от $250, CRM от $600, чат-боты от $120, AI-ассистенты от $400. Фильмы и рилсы — по проекту.', h1: 'Наши цены', sub: 'Стартовые цены в долларах США. Точная цена зависит от задачи — присылаем её письменно до начала работы.', more: 'Подробнее', see: 'Смотреть цены', film: 'Фильмы, реклама и рилсы', filmP: 'Каждый фильм и рилс разный: длительность, локации, персонажи, музыка. Расскажите идею — пришлём цену в течение рабочего дня.', filmA: 'Узнать цену' },
};
PR.ar = tr(PR.en);
function pricesPage() {
  const P = PR[LANG], U = BIZ_UI[LANG];
  const ld = [{ '@context': 'https://schema.org', ...ORG(), url: `${SITE.url}/prices/`, makesOffer: SHOWN().flatMap(b => b[LANG].prices.map(([n, p]) => ({ '@type': 'Offer', name: n, priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: p, priceCurrency: 'USD' } }))) }, crumbs([L.ui.home, '/'], [P.h1, '/prices/'])];
  return `${head({ title: P.title, desc: P.desc, path: '/prices/', og: '/media/og/prices.jpg', ld })}
<body class="sub arts bz pr">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main">
  <header class="st-h wrap"><h1>${P.h1}</h1><p class="sub">${P.sub}</p></header>
  ${SHOWN().map(priceBlock).join('\n')}
  <section class="sec pr-blk" aria-labelledby="pr-film"><div class="wrap pr-in"><h2 id="pr-film">${P.film}</h2><p class="pr-p">${P.filmP}</p><p class="ctas"><a class="pill" href="/start/">${P.filmA}</a></p></div></section>
  <div class="art wrap"><p class="bz-note">${U.note}</p></div>
</main>
${footer(true)}
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}


// Contacts and the studio page
const CT = {
  en: { title: 'Contacts — VERGHÉTHORN', desc: 'Write to VERGHÉTHORN in Telegram, WhatsApp or by email.', h1: 'Contacts', k: 'VERGHÉTHORN · Contacts', t: ['Let’s', 'talk'], open: 'Open', write: 'Write an email', copy: 'Copy', copied: 'Copied', note: 'Opens in a new tab — this page stays open, so you can come back any time.', sub: 'Write the way you like — the director replies personally, usually within an hour during the day.', tg: 'Telegram', wa: 'WhatsApp', mail: 'Email', start: 'Start a project', startP: 'Prefer a short brief? Answer a few questions — it takes two minutes.' },
  ru: { title: 'Контакты — VERGHÉTHORN', desc: 'Напишите VERGHÉTHORN в Telegram, WhatsApp или на почту.', h1: 'Контакты', k: 'VERGHÉTHORN · Контакты', t: ['Давайте', 'поговорим'], open: 'Открыть', write: 'Написать письмо', copy: 'Скопировать', copied: 'Скопировано', note: 'Откроется в новой вкладке — эта страница останется открытой, сюда можно вернуться в любой момент.', sub: 'Пишите, как вам удобно — режиссёр отвечает лично, днём обычно в течение часа.', tg: 'Telegram', wa: 'WhatsApp', mail: 'Почта', start: 'Начать проект', startP: 'Удобнее короткий бриф? Ответьте на несколько вопросов — это две минуты.' },
};
CT.ar = tr(CT.en);
function contactPage() {
  const C = CT[LANG];
  const ch = [
    { id: 'telegram', name: 'Telegram', v: CONTACT.tgName, h: CONTACT.tg, c1: '#2aa6df', c2: '#0b3a57', act: C.open + ' Telegram' },
    { id: 'whatsapp', name: 'WhatsApp', v: '+90 536 931 88 98', h: CONTACT.wa, c1: '#25d366', c2: '#0b4a2a', act: C.open + ' WhatsApp' },
    { id: 'email', name: C.mail, v: SITE.email, h: `mailto:${SITE.email}`, c1: '#e7b75b', c2: '#4a3410', act: C.write },
  ];
  const COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  const ld = [{ '@context': 'https://schema.org', '@type': 'ContactPage', name: C.title, url: `${SITE.url}/contact/`, inLanguage: LANG, mainEntity: { ...ORG(), email: SITE.email, telephone: '+905369318898', contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', email: SITE.email, telephone: '+905369318898', availableLanguage: ['English', 'Russian'], url: CONTACT.tg }], sameAs: [CONTACT.tg, ...Object.values(SITE.social).map(s => s.href)] } }, crumbs([L.ui.home, '/'], [C.h1, '/contact/'])];
  return `${head({ title: C.title, desc: C.desc, path: '/contact/', og: '/media/og/contact.jpg', ld })}
<body class="sl-home ctx-page">
<a class="skip" href="#main">${L.skip}</a>
${slHeader('/contact/')}
<main id="main">
<section class="ctx" aria-labelledby="ctx-h">
  <div class="ctx-bg" aria-hidden="true"></div><div class="sl-shade" aria-hidden="true"></div>
  <div class="sl-t ctx-t">
    <i class="sl-bar" aria-hidden="true"></i>
    <p class="sl-k">${C.k}</p>
    <h1 class="sl-title" id="ctx-h">${C.t.map(x => `<span class="tl"><b>${x}</b></span>`).join('')}</h1>
    <p class="sl-p">${C.sub}</p>
    <p class="sl-act"><a class="sl-pill" href="/start/">${C.start}</a></p>
  </div>
  <div class="ctx-win"><ul class="ctx-cards" data-ct-rail>${ch.map((x, i) => `<li><a href="${x.h}"${x.h.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'} data-ct="${i}" aria-label="${esc(x.act)}: ${esc(x.v)}"><b class="c-t">${x.name}</b></a></li>`).join('')}</ul></div>
  <div class="sl-ctrl ctx-ctrl">
    <button type="button" class="sl-arr" data-ct-prev aria-label="${L.ui.prev}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button type="button" class="sl-arr" data-ct-next aria-label="${L.ui.next}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <span class="sl-prog" aria-hidden="true"><i data-ct-prog></i></span>
    <span class="sl-num" aria-hidden="true"><b>0${ch.length}</b></span>
  </div>
</section>
</main>
<script type="application/json" id="ct-cfg">${JSON.stringify(ch.map(x => ({ id: x.id, name: x.name, v: x.v, h: x.h, act: x.act, c1: x.c1, c2: x.c2 })))}</script>
<script type="application/json" id="ct-glyph">${JSON.stringify(Object.fromEntries(ch.map(x => [x.id, GLYPH[x.id]])))}</script>
${footer(true)}
<script type="module" src="/static/js/contact.js?v=${V}"></script>
</body>
</html>
`;
}
const ST = {
  en: { title: 'Digital studio VERGHÉTHORN — films, reels, websites, CRM and AI assistants', desc: 'VERGHÉTHORN is a digital studio: films and ads for brands, reels, websites, CRM systems, AI assistants and brand design — made by one team, with one taste. Worldwide, remotely, under contract.', k: 'VERGHÉTHORN · Worldwide', h1: 'Digital studio', lead: 'Films, reels, websites, CRM systems and AI assistants — made by one studio, with one taste. You get one team for the picture, the words and the technology, so everything a client sees speaks in one voice.',
    what: 'What we make', how: 'How we work', steps: [['Brief', 'You tell us the task in a call or in a short brief. We ask what matters: who the client is, what should change.'], ['Plan and price', 'We send the plan, the deadlines and a fixed price in writing before work starts.'], ['Work in steps', 'You see the result at every step — script, design, first version — and correct it on the way.'], ['Launch and care', 'We launch, hand over everything you need and stay in touch for changes.']],
    who: 'Where we work', whoP: 'Remotely, worldwide, in English and Russian, under contract. Payments in US dollars.', cta: 'Start a project', see: 'See prices' },
  ru: { title: 'Digital-студия VERGHÉTHORN — фильмы, рилсы, сайты, CRM и AI-ассистенты', desc: 'VERGHÉTHORN — digital-студия: фильмы и реклама для брендов, рилсы, сайты, CRM-системы, AI-ассистенты и дизайн бренда — одна команда, один вкус. По всему миру, удалённо, по договору.', k: 'VERGHÉTHORN · по всему миру', h1: 'Digital-студия', lead: 'Фильмы, рилсы, сайты, CRM-системы и AI-ассистенты — одна студия, один вкус. У вас одна команда на картинку, тексты и технологии, поэтому всё, что видит клиент, говорит одним голосом.',
    what: 'Что мы делаем', how: 'Как мы работаем', steps: [['Задача', 'Вы рассказываете задачу на созвоне или в коротком брифе. Мы спрашиваем главное: кто клиент и что должно измениться.'], ['План и цена', 'Присылаем план, сроки и фиксированную цену письменно до начала работы.'], ['Работа по шагам', 'Вы видите результат на каждом шаге — сценарий, дизайн, первая версия — и правите по ходу.'], ['Запуск и поддержка', 'Запускаем, передаём всё нужное и остаёмся на связи для доработок.']],
    who: 'Где работаем', whoP: 'Удалённо, по всему миру, на русском и английском, по договору. Оплата в долларах США.', cta: 'Начать проект', see: 'Смотреть цены' },
};
ST.ar = tr(ST.en);
function studioPage() {
  const T = ST[LANG], S = SLIDES[LANG];
  const items = S.s.filter(x => x.id !== 'studio');
  const ld = [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: T.title, url: `${SITE.url}/about/`, inLanguage: LANG, mainEntity: { ...ORG(), description: T.desc, areaServed: 'Worldwide', knowsLanguage: ['en', 'ru', 'ar'] } }, crumbs([L.ui.home, '/'], [T.h1, '/about/'])];
  return `${head({ title: T.title, desc: T.desc, path: '/about/', og: '/media/og/about.jpg', ld })}
<body class="sub arts bz">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main">
  <article class="art wrap">
    <p class="art-k">${T.k}</p>
    <h1>${T.h1}</h1>
    <p class="art-lead">${T.lead}</p>
    <figure class="art-img"><img src="/media/s/studio-2560.webp?v=${MV}" alt="VERGHÉTHORN" width="2560" height="1706" decoding="async" fetchpriority="high"></figure>
    <div class="art-body">
      <h2>${T.what}</h2>
      <ul>${items.map(x => `<li><a href="${x.href}"><b>${x.card}</b></a> — ${x.p}</li>`).join('')}</ul>
      <h2>${T.how}</h2>
      <ol>${T.steps.map(([t, d]) => `<li><b>${t}.</b> ${d}</li>`).join('')}</ol>
      <h2>${T.who}</h2>
      <p>${T.whoP}</p>
      <p class="ctas"><a class="pill" href="/start/">${T.cta}</a><a class="pill ol" href="/prices/">${T.see}</a></p>
    </div>
  </article>
</main>
${footer(true)}
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}

const BH = {
  en: { title: 'CRM, website and chatbot development for business | VERGHÉTHORN', desc: 'VERGHÉTHORN DIGITAL: custom CRM, CRM for China–Russia trade, websites, chatbots and AI assistants. From $120, remote, under contract.', h1: 'Development for business', lead: 'CRM around your processes, websites that bring requests and assistants that answer your clients. We work remotely with companies in Russia, China, Türkiye and the UAE.' },
  ru: { title: 'Разработка CRM, сайтов и чат-ботов для бизнеса | VERGHÉTHORN', desc: 'VERGHÉTHORN DIGITAL: индивидуальные CRM, CRM для торговли с Китаем, сайты под ключ, чат-боты и ИИ-ассистенты. Цены от $120, работа удалённо по договору.', h1: 'Разработка для бизнеса', lead: 'CRM под ваши процессы, сайты, которые приводят заявки, и ассистенты, которые отвечают клиентам. Работаем удалённо — с компаниями из России, Китая, Турции и ОАЭ.' },
};
BH.ar = tr(BH.en);
function bizHub() {
  const U = BIZ_UI[LANG];
  const H = BH[LANG];
  const ld = [{ '@context': 'https://schema.org', ...ORG(), name: 'VERGHÉTHORN DIGITAL', description: H.desc, url: `${SITE.url}/development/`, makesOffer: BIZ.map(b => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: b[LANG].name, description: b[LANG].desc, url: `${SITE.url}/${b.slug}/` } })) }, crumbs([L.ui.home, '/'], [U.hub, '/development/'])];
  return `${head({ title: H.title, desc: H.desc, path: '/development/', og: '/media/og/development.jpg', ld })}
<body class="sub arts bz">
<a class="skip" href="#main">${L.skip}</a>
${gnav(true)}
<main id="main">
  <header class="st-h wrap"><h1>${H.h1}</h1><p class="sub">${H.lead}</p></header>
  <div class="ac-grid wrap">${SHOWN().map(b => `<a class="ac rv" href="/${b.slug}/"><span class="ac-img"><img src="${bzImg(b.img)}" alt="" loading="lazy" decoding="async"></span><span class="ac-t"><b>${b[LANG].name}</b><small>${b[LANG].desc}</small><em>${BIZ_UI[LANG].more || ''} ${ARROW}</em></span></a>`).join('')}
    <a class="ac rv" href="/${CASE.slug}/"><span class="ac-img"><img src="${bzImg(CASE.img[2])}" alt="" loading="lazy" decoding="async"></span><span class="ac-t"><b>${U.case}: Hermes CRM</b><small>${CASE[LANG].desc}</small><em>${U.see} ${ARROW}</em></span></a></div>
  <div class="art wrap">${bzContact(U, '')}</div>
</main>
${footer(true)}
${BZ_JS}
<script type="module" src="/static/js/sub.js?v=${V}"></script>
</body>
</html>
`;
}

function notFound() {
  const N = L.notFound;
  return `${head({ title: N.title, desc: N.text, path: '/404.html', noindex: true })}
<body class="nf"><main class="nf-main"><p class="lbl">404</p><h1>${N.h1}</h1><p class="lead">${N.text}</p><p><a class="btn" href="/">${N.home}</a></p></main></body></html>`;
}

function redirect(from, to) {
  const html = `${head({ title: 'VERGHÉTHORN', desc: L.moved, path: from, noindex: true, refresh: `<meta http-equiv="refresh" content="0; url=${to}">\n` })}
<body><p style="padding:40px"><a href="${to}">${L.moved}</a></p><script>location.replace(${JSON.stringify(to)})</script></body></html>`;
  const file = join(ROOT, from, 'index.html');
  mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html);
}

for (const d of ['work', 'practice', 'about', 'services', 'approach', 'contact', 'links', 'ru', 'ar']) { const p = join(ROOT, d); if (existsSync(p)) rmSync(p, { recursive: true }); }
const localize = html => {
  const L2 = LANG, skip = `media\\/|static\\/|ru\\/|ar\\/|favicon|hermes${L2 === 'ar' ? '|articles\\/' : ''}`;
  return html
    .replace(new RegExp(`href="\\/(?!${skip})`, 'g'), `href="/${L2}/`)
    .replace(new RegExp(`(content|href)="https:\\/\\/verghethorn\\.com\\/(?!${skip})`, 'g'), `$1="https://verghethorn.com/${L2}/`)
    .replace(new RegExp(`"(url|item)":"https:\\/\\/verghethorn\\.com\\/(?!${skip})`, 'g'), `"$1":"https://verghethorn.com/${L2}/`);
};
const alt = path => LANGS.filter(([c]) => !(c === 'ar' && NOAR(path))).map(([c]) => `<link rel="alternate" hreflang="${c}" href="${SITE.url}${c === 'en' ? '' : '/' + c}${path}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE.url}${path}">`;
const out = (path, html) => {
  const dir = LANG === 'en' ? path : `/${LANG}${path}`;
  if (LANG !== 'en') html = localize(html);
  // messengers and socials open in a new tab, so the site stays open behind them
  html = html.replace(/<a ([^>]*?)href="(https:\/\/(?:t\.me|wa\.me|www\.instagram\.com|www\.youtube\.com|www\.tiktok\.com)[^"]*)"([^>]*)>/g, (m, pre, h, post) => /target=/.test(pre + post) ? m : `<a ${pre}href="${h}"${post} target="_blank" rel="noopener">`.replace(/ rel="me noopener" target="_blank" rel="noopener"/, ' rel="me noopener" target="_blank"'));
  html = html.replace('<!--ALT-->', alt(path));
  const file = join(ROOT, dir, 'index.html'); mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html);
};
const urls = [];
const old = [['/crm-china/', '/crm/'], ['/portfolio/', '/'], ['/services/', '/'], ['/approach/', '/'], ['/links/', '/#contact'], ['/work/', '/'], ['/work/living-shapes/', '/'], ['/work/usefive/', '/'], ['/work/living-frame/', '/'], ['/practice/', '/']];
for (const [code, , C] of LANGS) {
  useLang(code, C);
  out('/', homeImm());
  for (const F of SHOWN_SVC()) out(`/${F.slug}/`, servicePage(F));
  out('/start/', startPage());
  out('/development/', bizHub());
  out('/prices/', pricesPage());
  out('/contact/', contactPage());
  out('/about/', studioPage());
  for (const B of SHOWN()) out(`/${B.slug}/`, bizPage(B));
  out(`/${CASE.slug}/`, casePage());
  if (code !== 'ar') { out('/articles/', articlesIndex()); for (const a of ARTICLES) out(`/articles/${a.slug}/`, articlePage(a)); }
  for (const p of ['/', ...SHOWN_SVC().map(F => `/${F.slug}/`), '/start/', '/about/', '/contact/', '/prices/', '/development/', ...SHOWN().map(B => `/${B.slug}/`), `/${CASE.slug}/`, '/articles/', ...ARTICLES.map(a => `/articles/${a.slug}/`)].filter(p => !(code === 'ar' && NOAR(p)))) urls.push(`${SITE.url}${code === 'en' ? '' : '/' + code}${p}`);
}
useLang('en', EN);
old.forEach(([a, b]) => { redirect(a, b); redirect('/ru' + a, '/ru' + b); });
useLang('ar', AR); old.forEach(([a, b]) => redirect('/ar' + a, '/ar' + b)); useLang('en', EN);
writeFileSync(join(ROOT, '404.html'), notFound());
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${BUILD_DATE}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log('built · v' + V);
