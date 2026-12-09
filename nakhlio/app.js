/* Nakhlio — mobile web app prototype (installable PWA). */
(function () {
'use strict';

/* ---------- extra texts used by screens ---------- */
const EXTRA = {
  en: { catalog: 'Catalog', nothing: 'Nothing found', nothing_d: 'Try another word or open a section below.', all_sections: 'All sections', price_from: 'Price', title_f: 'Title', category: 'Category', photo: 'Photos', add_photo: 'Add photos', demo_pay: 'demo', post_parcel: 'Post a trip or request', agree_rules: 'I have read the rules. I carry only open items and check the contents myself.', what: 'What', weight: 'Weight', kg: 'kg', date: 'Date', from_to: 'Route', guest: 'Guest', you: 'You', client_lang: 'Client language', top: 'Top', pro: 'PRO', yours: 'yours', members: 'members', room_hello: 'Assalamu alaikum! Welcome to the room.', room_rule: 'Remember the Majlis rules: no politics, no religious disputes.', write_room: 'Write to the room…', km: 'km', min: 'min', any: 'Anyone', audience: 'Suitable for', term_l: 'Rental term', cc: 'Engine', open_maps: 'Location on the map', walk_to: 'walk', open: 'Open', help_post: 'Offer help', ask_family: 'Ask parents', q_tag: 'Question', e_tag: 'Experience', comment: 'Comment', reply: 'Reply', dm: 'Message privately', reply_to: 'Replying to', comments_t: 'Questions & comments', comment_ph: 'Write a comment…', seller: 'Author', on_since: 'on Nakhlio since', langs_spoken: 'Speaks', event_org: 'Organiser', auto_tr: 'Translated automatically' },
  ru: { catalog: 'Каталог', nothing: 'Ничего не найдено', nothing_d: 'Попробуйте другое слово или откройте раздел ниже.', all_sections: 'Все разделы', price_from: 'Цена', title_f: 'Заголовок', category: 'Категория', photo: 'Фото', add_photo: 'Добавить фото', demo_pay: 'демо', post_parcel: 'Разместить поездку или запрос', agree_rules: 'Я прочитал правила. Перевожу только открытые вещи и сам проверяю содержимое.', what: 'Что', weight: 'Вес', kg: 'кг', date: 'Дата', from_to: 'Маршрут', guest: 'Гость', you: 'Вы', client_lang: 'Язык клиента', top: 'Топ', pro: 'PRO', yours: 'ваше', members: 'участников', room_hello: 'Ассаляму алейкум! Добро пожаловать в комнату.', room_rule: 'Помните правила Меджлиса: без политики и споров о религии.', write_room: 'Написать в комнату…', km: 'км', min: 'мин', any: 'Всем', audience: 'Подходит', term_l: 'Срок аренды', cc: 'Двигатель', open_maps: 'Место на карте', walk_to: 'пешком', open: 'Открыть', help_post: 'Предложить помощь', ask_family: 'Спросить родителей', q_tag: 'Вопрос', e_tag: 'Опыт', comment: 'Комментировать', reply: 'Ответить', dm: 'Написать лично', reply_to: 'Ответ для', comments_t: 'Вопросы и комментарии', comment_ph: 'Напишите комментарий…', seller: 'Автор', on_since: 'на Nakhlio с', langs_spoken: 'Говорит', event_org: 'Организатор', auto_tr: 'Переведено автоматически' },
  ar: { catalog: 'الكتالوج', nothing: 'لا توجد نتائج', nothing_d: 'جرّب كلمة أخرى أو افتح قسماً بالأسفل.', all_sections: 'كل الأقسام', price_from: 'السعر', title_f: 'العنوان', category: 'الفئة', photo: 'الصور', add_photo: 'أضف صوراً', demo_pay: 'تجريبي', post_parcel: 'أضف رحلة أو طلباً', agree_rules: 'قرأت القواعد. أنقل الأغراض المفتوحة فقط وأفحص المحتوى بنفسي.', what: 'ماذا', weight: 'الوزن', kg: 'كجم', date: 'التاريخ', from_to: 'المسار', guest: 'زائر', you: 'أنت', client_lang: 'لغة العميل', top: 'مميز', pro: 'PRO', yours: 'إعلانك', members: 'عضو', room_hello: 'السلام عليكم! أهلاً بك في الغرفة.', room_rule: 'تذكّر قواعد المجلس: لا سياسة ولا جدال في الدين.', write_room: 'اكتب في الغرفة…', km: 'كم', min: 'د', any: 'للجميع', audience: 'مناسب لـ', term_l: 'مدة الإيجار', cc: 'المحرك', open_maps: 'الموقع على الخريطة', walk_to: 'مشياً', open: 'فتح', help_post: 'اعرض مساعدة', ask_family: 'اسأل الأهالي', q_tag: 'سؤال', e_tag: 'تجربة', comment: 'تعليق', reply: 'رد', dm: 'رسالة خاصة', reply_to: 'رداً على', comments_t: 'الأسئلة والتعليقات', comment_ph: 'اكتب تعليقاً…', seller: 'صاحب الإعلان', on_since: 'في نخليو منذ', langs_spoken: 'يتحدث', event_org: 'المنظّم', auto_tr: 'ترجمة تلقائية' },
};
for (const k in EXTRA) Object.assign(I18N[k], EXTRA[k]);

/* ---------- state ---------- */
const KEY = 'nakhlio_v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.saved = S.saved || []; S.chats = S.chats || {}; S.going = S.going || {}; S.posts = S.posts || {}; S.req = S.req || {}; S.reported = S.reported || {}; S.helped = S.helped || {}; S.cm = S.cm || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const DEMO = !!window.NAKHLIO_DEMO || /[?&]demo=1/.test(location.search);
if (DEMO) { S.demoSkip = true; try { localStorage.setItem('nakhlio_v1', JSON.stringify(S)); } catch (e) {} }
if (S.me && /[#&](ph|em)=/.test(location.hash)) { const h = new URLSearchParams(location.hash.slice(1)); if (h.get('ph')) S.me.phone = h.get('ph'); if (h.get('em')) S.me.email = h.get('em'); save(); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
const browserLang = (() => { const n = (navigator.language || 'en').slice(0, 2); return LANGS.some(l => l.code === n) ? n : 'en'; })();
let lang = S.lang || browserLang;
const TRL = () => (window.TR && window.TR[lang]) || { u: {}, c: {} };
const t = (k) => (I18N[lang] && I18N[lang][k]) || TRL().u[k] || I18N.en[k] || k;
const L = (o) => (o == null ? '' : typeof o === 'string' ? o : o.__live ? liveTx(o) : (o[lang] || (o.en && TRL().c[o.en]) || o.en || o.ru || ''));
const dir = () => (LANGS.find(l => l.code === lang) || {}).dir || 'ltr';
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const locale = () => ({ ar: 'ar-SA', fa: 'fa-IR', ur: 'ur-PK', ru: 'ru-RU', tr: 'tr-TR', fr: 'fr-FR', id: 'id-ID', ms: 'ms-MY', bn: 'bn-BD', hi: 'hi-IN' }[lang] || 'en-US');
const nf = (n, d) => new Intl.NumberFormat(locale(), { maximumFractionDigits: d == null ? 0 : d }).format(n);
const nfy = (n) => new Intl.NumberFormat(locale(), { useGrouping: false }).format(n);
const PLF = { ru: { results: ['объявление', 'объявления', 'объявлений'], answers: ['ответ', 'ответа', 'ответов'], members: ['участник', 'участника', 'участников'] }, en: { results: ['listing', 'listings'], answers: ['answer', 'answers'], members: ['member', 'members'] } };
const tn = (k, n) => { const f = PLF[lang] && PLF[lang][k]; if (!f) return t(k); if (lang === 'en') return f[n === 1 ? 0 : 1]; const a = n % 10, b = n % 100; return f[a === 1 && b !== 11 ? 0 : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 1 : 2]; };
const money = (n) => nf(n) + ' ' + t('sar');
const img = (name) => (name && /^(https?:|data:|blob:)/.test(name) ? name : 'img/' + name + '.jpg');

/* ---------- icons ---------- */
const P = {
  scissors: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12', truck: 'M14 17V5H2v12h3M14 8h4l4 4v5h-3M14 17h-4M7.5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16.5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', laptop: 'M5 5h14a1 1 0 0 1 1 1v10H4V6a1 1 0 0 1 1-1zM2 19h20', dumbbell: 'M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12',
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z', heart: 'M12 20s-7-4.4-9.2-8.6C1.4 8.6 3 5 6.6 5c2 0 3.4 1.2 5.4 3.3C14 6.2 15.4 5 17.4 5 21 5 22.6 8.6 21.2 11.4 19 15.6 12 20 12 20z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5', back: 'M15 5l-7 7 7 7', chev: 'M9 5l7 7-7 7',
  bed: 'M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 14h18M3 18v2M21 18v2M7 9V6h10v3', bath: 'M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6 6 0 0 1 3.5 6', layers: 'M12 3 2 8l10 5 10-5zM2 13l10 5 10-5',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', walk: 'M13 4.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM10 22l2-7 3 3v4M8 12l2-5 4 1 3 4M10 7l-2 1-2 4',
  car: 'M5 16h14M3 16v-3l2-5h14l2 5v3h-2M3 16h2M7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM5 11h14',
  scooter: 'M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.5 16.5h7l1.5-6h-3M15 4h2l1 6.5M4 13h6l1 3.5', kick: 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 17h10M17 17 14 4h3',
  tag: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01', box: 'M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
  plane: 'M2.5 13.5 21 6l-3.5 13-5-4-3 3v-5l7.5-6.5-9.5 5.5z', hand: 'M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V11M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.5 15a1.6 1.6 0 0 1 2.6-1.8L7 14',
  majlis: 'M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3',
  male: 'M10 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM14.5 9.5 20 4M15 4h5v5', female: 'M12 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM12 14v8M9 19h6',
  family: 'M7 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3 21v-6a4 4 0 0 1 8 0M13 21v-6a4 4 0 0 1 8 0M9.5 21v-2a2.5 2.5 0 0 1 5 0v2',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5', phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',
  shield: 'M12 3 4 6v6c0 4.5 3.4 8.4 8 9 4.6-.6 8-4.5 8-9V6zM8.5 12l2.5 2.5 4.5-5', check: 'M5 12.5 10 17 19 7', send: 'M4 12 20 4l-4 16-4-7zM12 13l8-9',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z', info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 7.5v.5',
  x: 'M6 6l12 12M18 6 6 18', plus: 'M12 5v14M5 12h14', wifi: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.5',
  ac: 'M12 2v20M4 7l16 10M20 7 4 17M9 4l3 2 3-2M9 20l3-2 3 2', water: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z', power: 'M13 2 4 14h7l-1 8 9-12h-7z',
  parking: 'M5 3h14v18H5zM10 17V7h3.5a3 3 0 0 1 0 6H10', lift: 'M5 3h14v18H5zM9 9l3-3 3 3M9 15l3 3 3-3', kitchen: 'M6 3v8a2 2 0 0 0 2 2v8M10 3v8a2 2 0 0 1-2 2M8 3v6M16 21V3c2 1 3 4 3 7s-1 4-3 4',
  washer: 'M4 3h16v18H4zM12 18a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM7 6h2', cleaning: 'M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6zM18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z',
  security: 'M12 3 4 6v6c0 4.5 3.4 8.4 8 9 4.6-.6 8-4.5 8-9V6zM8.5 12l2.5 2.5 4.5-5', pool: 'M2 18c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 6 0M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8',
  lock: 'M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', flag: 'M5 21V4M5 4h11l-2 4 2 4H5', ball: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7l4 3-1.5 4.5h-5L8 10zM12 3v4M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5 7 18.5M8 10 3.5 8.5',
  tent: 'M3 20 12 4l9 16zM12 4v16M9 20l3-6 3 6', cake: 'M4 20h16v-7H4zM4 15c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 4 0M12 13V9M12 6.5a1.2 1.2 0 0 1 0-2.5c.7 0 1.2 1.2 0 2.5z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
  up: 'M12 19V5M6 11l6-6 6 6', palette: 'M12 3a9 9 0 0 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-1.3-1-1.5-1-2.5 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4-4-7.5-9-7.5zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1', battery: 'M3 8h15v8H3zM21 11v2M6 11v2M9 11v2',
  seat: 'M7 4h6l1 9H6zM5 13h11l1 4H5zM7 17v3M15 17v3', share: 'M12 15V3M8 7l4-4 4 4M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8', dots: 'M5 12h.01M12 12h.01M19 12h.01',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1', siren: 'M7 18v-5a5 5 0 0 1 10 0v5M5 18h14v3H5zM12 3v2M4.2 6.2l1.4 1.4M19.8 6.2l-1.4 1.4',
  play: 'M8 5.5v13l11-6.5z', sliders: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4', translate: 'M4 5h8M8 3v2M6 5c0 4 2.5 7 6 8M10 5c-.5 3.5-3 7-6 8M13 21l4-9 4 9M14.5 18h5', camera: 'M4 8h3l2-3h6l2 3h3v12H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  coin: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6.5v1.5M12 16v1.5',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1zM17 20a4 4 0 0 1-4 2h-1', book: 'M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z',
  bank: 'M3 6h18v12H3zM3 10h18M7 15h3', sim: 'M7 3h7l4 4v14H7zM10 12h5v5h-5z', idcard: 'M3 5h18v14H3zM8.5 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5.5 16a3 3 0 0 1 6 0M14 9h4M14 13h4',
  train: 'M6 3h12v13H6zM6 10h12M9 19l-2 2M15 19l2 2M9 13.5h.01M15 13.5h.01', grad: 'M2 9l10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5M22 9v6',
  medic: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11zM12 9v5M9.5 11.5h5', contract: 'M6 3h9l4 4v14H6zM9 12h7M9 16h5M14 3v5h5', star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
};
const FILL = { star: 1 };
const ic = (n, cls) => `<svg class="${cls || ''}" viewBox="0 0 24 24" fill="${FILL[n] ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${FILL[n] ? 0 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---------- brand & illustrations ---------- */
const logo = (bg) => `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" fill="${bg || '#0F5C4C'}"/><path d="M15 54V30a17 17 0 0 1 34 0v24z" fill="#F6F1E8"/><g fill="none" stroke="#0F5C4C" stroke-width="2.6" stroke-linecap="round"><path d="M32 52V31"/><path d="M32 31c-4-4-10-4.5-14-1.5"/><path d="M32 31c4-4 10-4.5 14-1.5"/><path d="M32 31c-3-6-8-8.5-12.5-8"/><path d="M32 31c3-6 8-8.5 12.5-8"/><path d="M32 31c-.5-6 .5-10 0-12.5"/></g><circle cx="29" cy="35" r="2.3" fill="#E3A23B"/><circle cx="35" cy="35" r="2.3" fill="#E3A23B"/><circle cx="32" cy="38.5" r="2.3" fill="#E3A23B"/></svg>`;
const palmShape = (x, h, s) => `<g transform="translate(${x} ${120 - h}) scale(${s})"><path d="M0 ${h / s} C2 ${h / s * .6} -2 ${h / s * .3} 0 0" stroke="currentColor" stroke-width="4" fill="none"/><path d="M0 0c-10-8-24-8-32 2 10-3 20-2 32-2zM0 0c10-8 24-8 32 2-10-3-20-2-32-2zM0 0c-6-12-16-16-26-14 9 2 18 7 26 14zM0 0c6-12 16-16 26-14-9 2-18 7-26 14z" fill="currentColor"/></g>`;
const skyline = () => `<svg class="sky" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <circle cx="318" cy="38" r="20" fill="#E3A23B" opacity=".9"/>
  <g color="rgba(255,255,255,.10)">${palmShape(22, 78, 1)}${palmShape(372, 70, .9)}</g>
  <g fill="rgba(255,255,255,.16)">
    <rect x="96" y="34" width="9" height="86"/><path d="M93 36h15l-7.5-16z"/><rect x="97.5" y="12" width="2" height="8"/>
    <rect x="244" y="34" width="9" height="86"/><path d="M241 36h15l-7.5-16z"/><rect x="247.5" y="12" width="2" height="8"/>
    <path d="M128 120V92a46 46 0 0 1 92 0v28z"/>
  </g>
  <path d="M152 92a22 22 0 0 1 44 0z" fill="#2FA07F" opacity=".9"/><rect x="173" y="62" width="2" height="9" fill="#2FA07F"/>
  <g color="rgba(255,255,255,.2)">${palmShape(300, 62, .75)}${palmShape(62, 52, .6)}</g>
  <rect x="0" y="112" width="400" height="8" fill="rgba(255,255,255,.12)"/>
</svg>`;
const phoneIllus = () => `<svg viewBox="0 0 250 230" aria-hidden="true">
  <rect x="70" y="8" width="110" height="214" rx="22" fill="#0A4538" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
  <rect x="78" y="18" width="94" height="194" rx="15" fill="#F6F1E8"/>
  ${[0, 1, 2].map(r => [0, 1, 2].map(c => (r === 1 && c === 1) ? '' : `<rect x="${88 + c * 27}" y="${38 + r * 32}" width="20" height="20" rx="6" fill="${['#E2EFEA', '#FBF0DC', '#E3F0F7', '#F8E6EC'][(r + c) % 4]}"/>`).join('')).join('')}
  <g transform="translate(110 65) scale(.5)">${logo().replace('<svg viewBox="0 0 64 64" aria-hidden="true">', '').replace('</svg>', '')}</g>
  <circle cx="126" cy="81" r="23" fill="none" stroke="#E3A23B" stroke-width="3" stroke-dasharray="5 5"/>
  <rect x="98" y="196" width="54" height="5" rx="2.5" fill="#d8d0c2"/>
  <path d="M188 150c14-6 24 2 30 12" stroke="#E3A23B" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M214 150l5 13-13-3" stroke="#E3A23B" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <g color="rgba(255,255,255,.18)">${palmShape(32, 100, .9).replace('translate(32 20)', 'translate(32 130)')}</g>
</svg>`;
const emptyIllus = (kind) => `<svg viewBox="0 0 160 110" aria-hidden="true"><ellipse cx="80" cy="100" rx="60" ry="7" fill="#E7E1D6"/>
  ${kind === 'chat' ? '<rect x="30" y="22" width="70" height="44" rx="14" fill="#E2EFEA"/><path d="M44 66l-6 12 16-12z" fill="#E2EFEA"/><rect x="66" y="44" width="64" height="38" rx="13" fill="#FBF0DC"/><path d="M116 82l6 10-15-10z" fill="#FBF0DC"/><circle cx="52" cy="44" r="4" fill="#0F5C4C"/><circle cx="65" cy="44" r="4" fill="#0F5C4C"/><circle cx="78" cy="44" r="4" fill="#0F5C4C"/>'
  : kind === 'lock' ? '<rect x="50" y="44" width="60" height="50" rx="12" fill="#F8E6EC"/><path d="M62 44V34a18 18 0 0 1 36 0v10" stroke="#C2577A" stroke-width="7" fill="none"/><circle cx="80" cy="66" r="6" fill="#C2577A"/><rect x="77" y="66" width="6" height="14" rx="3" fill="#C2577A"/>'
  : '<path d="M80 96V48" stroke="#8a6b45" stroke-width="6" stroke-linecap="round"/><path d="M80 48c-14-12-34-10-44 2 14-5 30-4 44-2zM80 48c14-12 34-10 44 2-14-5-30-4-44-2zM80 48c-8-16-22-22-36-18 12 2 26 9 36 18zM80 48c8-16 22-22 36-18-12 2-26 9-36 18z" fill="#0F5C4C"/><circle cx="74" cy="56" r="4" fill="#E3A23B"/><circle cx="84" cy="57" r="4" fill="#E3A23B"/>'}
</svg>`;
const mapSvg = (dist) => {
  const d = Math.max(0.3, Math.min(8, dist));
  const px = 300 - (48 + d * 24);
  return `<svg viewBox="0 0 360 200" aria-hidden="true">
  <rect width="360" height="200" fill="#EFE9DC"/>
  <path d="M0 140C80 120 140 160 220 130S330 90 360 100" stroke="#fff" stroke-width="14" fill="none"/>
  <path d="M90 0C100 60 80 120 110 200M250 0c-10 50 20 110 0 200" stroke="#fff" stroke-width="10" fill="none"/>
  <path d="M0 60h360" stroke="#fff" stroke-width="6"/>
  <ellipse cx="170" cy="40" rx="40" ry="18" fill="#D8E8D6"/><ellipse cx="60" cy="175" rx="34" ry="14" fill="#D8E8D6"/>
  <path d="M${px} 92 Q ${(px + 300) / 2} 60 300 92" stroke="#0F5C4C" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
  <g transform="translate(300 92)"><circle r="20" fill="#0F5C4C" opacity=".12"/><path d="M-11 6V-1a11 11 0 0 1 22 0v7z" fill="#2FA07F"/><rect x="-16" y="-14" width="4" height="20" fill="#0F5C4C"/><rect x="12" y="-14" width="4" height="20" fill="#0F5C4C"/></g>
  <g transform="translate(${px} 92)"><path d="M0 0c-9-9-14-14-14-21a14 14 0 0 1 28 0c0 7-5 12-14 21z" fill="#E3A23B" transform="translate(0 -2)"/><circle cy="-23" r="5" fill="#fff"/></g>
</svg>`; };

/* ---------- prayer times (Umm al-Qura, Medina) ---------- */
function prayerTimes(y, m, d) {
  const lat = 24.4672, lng = 39.6112, tz = 3;
  const rad = x => x * Math.PI / 180, deg = x => x * 180 / Math.PI;
  const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
  let Y = y, M = m; if (M <= 2) { Y -= 1; M += 12; }
  const A = Math.floor(Y / 100), B = 2 - A + Math.floor(A / 4);
  const jd0 = Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + d + B - 1524.5 - lng / (15 * 24);
  const sun = (jd) => { const D = jd - 2451545; const g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
    const Ls = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360), e = 23.439 - 0.00000036 * D;
    const RA = fix(deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(Ls)), Math.cos(rad(Ls)))) / 15, 24);
    return { decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(Ls)))), eqt: q / 15 - RA }; };
  const mid = (tt) => fix(12 - sun(jd0 + tt).eqt, 24);
  const at = (angle, tt, ccw) => { const dc = sun(jd0 + tt).decl; const v = (-Math.sin(rad(angle)) - Math.sin(rad(dc)) * Math.sin(rad(lat))) / (Math.cos(rad(dc)) * Math.cos(rad(lat)));
    const T = deg(Math.acos(Math.max(-1, Math.min(1, v)))) / 15; return mid(tt) + (ccw ? -T : T); };
  const asrA = (tt) => { const dc = sun(jd0 + tt).decl; return -deg(Math.atan(1 / (1 + Math.tan(rad(Math.abs(lat - dc)))))); };
  const adj = (h) => (h + tz - lng / 15) * 60;
  const maghrib = adj(at(0.833, 18 / 24, false));
  return { fajr: adj(at(18.5, 5 / 24, true)), sunrise: adj(at(0.833, 6 / 24, true)), dhuhr: adj(mid(12 / 24)) + 1, asr: adj(at(asrA(13 / 24), 13 / 24, false)), maghrib, isha: maghrib + 90 };
}
const medinaNow = () => new Date(Date.now() + 3 * 3600e3);
const hm = (min) => { min = Math.round(min); const h = Math.floor(min / 60) % 24, mm = min % 60; return nf(h) .padStart(2, lang === 'en' ? '0' : '') + ':' + String(mm).padStart(2, '0').replace(/\d/g, x => nf(+x)); };
function nextPrayer() {
  const n = medinaNow(); const cur = n.getUTCHours() * 60 + n.getUTCMinutes() + n.getUTCSeconds() / 60;
  const pt = prayerTimes(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
  const order = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  let nx = order.find(k => pt[k] > cur), left;
  if (!nx) { nx = 'fajr'; left = 1440 - cur + pt.fajr; } else left = pt[nx] - cur;
  return { pt, nx, left };
}

/* ---------- currency (indicative) ---------- */
const CUR = { ru: ['RUB', 82], ur: ['PKR', 280], id: ['IDR', 16300], ms: ['MYR', 4.3], tr: ['TRY', 41], bn: ['BDT', 122], hi: ['INR', 88], fr: ['EUR', .86], fa: ['USD', 1], en: ['USD', 1], ar: ['USD', 1] };

/* ---------- environment ---------- */
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
const isPhone = () => (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) && Math.min(screen.width, screen.height) < 820;
const isInApp = () => /Instagram|FBAN|FBAV|FB_IAB|Line\/|TikTok|Snapchat|Telegram|musical_ly/i.test(navigator.userAgent);
const platform = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(navigator.userAgent) ? 'android' : 'other';
let bip = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); bip = e; });
addEventListener('appinstalled', () => { S.installed = true; save(); boot(); });

/* ---------- routing ---------- */
const root = document.getElementById('root');
let stack = [{ v: window.MG_APP ? 'mg' : 'home' }];
const cur = () => stack[stack.length - 1];
function go(v, p) { stack.push(Object.assign({ v }, p || {})); try { history.pushState({ n: stack.length }, ''); } catch (e) {} render(true); }
function back() { if (stack.length > 1) { stack.pop(); render(true); } }
addEventListener('popstate', () => { if (stack.length > 1) { stack.pop(); render(true); } });
function tab(v) { if (window.MG_APP && !String(v).startsWith('mg')) v = 'mg'; stack = [{ v }]; render(true); }

function toast(msg) { const b = document.getElementById('toasts'); const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; b.appendChild(el); setTimeout(() => el.remove(), 2600); }

/* ---------- gates ---------- */
function setDoc() { document.documentElement.lang = lang; document.documentElement.dir = dir(); }

function langPillGate() { return `<button class="lang-pill langsel" data-act="gatelang">${ic('globe')}${esc((LANGS.find(l => l.code === lang) || {}).name)}</button>`; }

function gateDesktop() {
  root.innerHTML = `<div class="gate center">
    <div class="brand">${logo('#fff').replace('#fff"', 'rgba(255,255,255,.12)"')}Nakhlio</div>
    <h1>${t('gate_phone_title')}</h1><p>${t('gate_phone_text')}</p>
    <div class="qr" id="qr"></div>
    ${DEMO ? '<p class="small">nakhlio.app</p>' : ''}
    <div class="push" style="margin-top:18px"><button class="btn primary" data-act="deskdemo">${t('gate_demo')}</button></div>
  </div>`;
  try { new QRCode(document.getElementById('qr'), { text: DEMO ? 'https://nakhlio.app' : location.href.split('#')[0], width: 200, height: 200, colorDark: '#0F5C4C', colorLight: '#ffffff' }); } catch (e) {}
}
function gateInApp() {
  root.innerHTML = `<div class="gate">${langPillGate()}
    <div class="brand">${logo()}Nakhlio</div>
    <h1>${t('inapp_title')}</h1><p>${t('inapp_text')}</p>
    <div class="illus">${phoneIllus()}</div>
    <div class="push"><button class="btn primary full" data-act="copylink">${ic('copy')}${t('copy_link')}</button>
    <button class="btn ghostw full" data-act="webok">${t('web_continue')}</button>
      ${DEMO ? `<button class="btn ghostw full" data-act="demoskip">${t('demo_continue')}</button>` : ''}</div></div>`;
}
function gateInstall() {
  const pf = platform();
  const steps = pf === 'ios' ? [t('ios_1') + ' ' + ic('share'), t('ios_2'), t('ios_3')] : [t('and_1'), t('and_2'), t('and_3')];
  root.innerHTML = `<div class="gate">${langPillGate()}
    <div class="brand">${logo('rgba(255,255,255,.12)')}Nakhlio</div>
    <h1>${t('install_title')}</h1><p>${t('install_text')}</p>
    ${pf !== 'ios' ? `<div class="gate-choice">
      <button class="btn primary full" data-act="install">${ic('plus')}${t('install_btn')}</button>
      <button class="btn ghostw full" data-act="webok">${t('web_continue')}</button>
    </div>` : ''}
    <ol class="steps">${steps.map((s, i) => `<li><span class="n">${nf(i + 1)}</span><span>${s}</span></li>`).join('')}</ol>
    <div class="push">
      ${pf !== 'ios' ? `<p class="small">${t('install_menu')}</p>` : `<button class="btn ghostw full" data-act="webok">${t('web_continue')}</button>`}
      ${DEMO ? `<button class="btn ghostw full" data-act="demoskip">${t('demo_continue')}</button>` : ''}
    </div></div>`;
}
function gateLang(inApp) {
  root.innerHTML = `<div class="gate light" style="${inApp ? '' : ''}">
    <div class="brand" style="color:var(--palm)">${logo()}Nakhlio</div>
    <h1 style="margin-top:26px">${t('lang_title')}</h1><p style="color:var(--ink-2)">${t('lang_sub')}</p>
    <div class="langs">${LANGS.map(l => `<button class="lang ${l.code === lang ? 'on' : ''}" data-act="setlang" data-v="${l.code}" dir="${l.dir}"><b>${l.name}</b><small>${l.latin}</small></button>`).join('')}</div>
    ${inApp ? `<div class="push"><button class="btn soft full" data-act="gateback">${t('back')}</button></div>` : ''}
  </div>`;
}

/* ---------- shared pieces ---------- */
const homeBtn = () => `<button class="ibtn home-btn" data-act="tab" data-v="home" aria-label="Nakhlio" title="Nakhlio">${logo()}</button>`;
const topbar = (title, opts) => `<div class="topbar">${opts && opts.noBack ? '' : `<button class="ibtn" data-act="back" aria-label="${t('back')}">${ic('back', 'flip')}</button>`}<h1>${esc(title)}</h1>${(opts && opts.right) || ''}${opts && opts.noBack ? '' : homeBtn()}</div>`;
/* approximate district centres — the map shows the district, never the exact building */
const GEO = { central: [24.4686, 39.6111], ranuna: [24.4575, 39.6195], fath: [24.4935, 39.5995], sultanah: [24.4795, 39.5860], rayah: [24.5290, 39.5615], jamiah: [24.4810, 39.5480], qaswa: [24.4410, 39.6480], salam: [24.4905, 39.5660], iskan: [24.5095, 39.6215], aziziyah: [24.4245, 39.6150] };
function mapBlock(dk, capHtml) {
  const g = GEO[dk] || GEO.central; const name = loc(dk) + ', Medina';
  const gm = `https://www.google.com/maps/search/?api=1&query=${g[0]},${g[1]}`;
  const am = `https://maps.apple.com/?ll=${g[0]},${g[1]}&q=${encodeURIComponent(name)}&z=14`;
  return `<div class="map real"><iframe src="https://maps.google.com/maps?q=${g[0]},${g[1]}&z=14&hl=${lang}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="${esc(name)}"></iframe></div>
    <div class="map-cap">${capHtml}</div>
    <div class="maplinks"><a class="btn sm soft" href="${gm}" target="_blank" rel="noopener">${small('pin')}Google Maps</a><a class="btn sm soft" href="${am}" target="_blank" rel="noopener">${small('pin')}Apple Maps</a></div>`;
}
const termSuffix = (term, kind) => term === 'daily' ? (kind ? t('per_day') : t('per_night')) : term === 'monthly' ? t('per_month') : t('per_year');
const isSaved = (id) => S.saved.includes(id);
const heart = (id) => `<button class="heart ${isSaved(id) ? 'on' : ''}" data-act="save" data-v="${id}" aria-label="♡">${ic('heart')}</button>`;
const distTxt = (h) => h.walk ? `${nf(h.walk)} ${t('min')} ${t('walk_to')}` : `${nf(h.km, 1)} ${t('km')}`;

function houseCard(h) {
  return `<div class="lcard"><button data-act="go" data-v="house" data-id="${h.id}" style="display:block;width:100%;text-align:start">
    <div class="ph"><img src="${img(h.photos[0])}" alt="" loading="lazy"><span class="chip-on-photo">${ic('shield')}${t('verified').split('·')[0].trim()}</span><span class="rating">${ic('star')}${nf(h.rating, 1)}</span></div>
    <div class="body"><div class="ttl">${esc(L(h.title))}</div>
    <div class="meta"><span>${ic('pin')}${esc(loc(h.dist))}</span><span>${ic(h.walk ? 'walk' : 'car')}${distTxt(h)}</span><span>${ic('bed')}${nf(h.rooms)}</span></div>
    <div class="price num">${money(h.price)} <small>${termSuffix(h.term)}</small></div></div></button>${heart(h.id)}</div>`;
}
function trCard(x) {
  const spec = x.kind === 'cars' ? `${ic('seat')}${nf(x.seats)}` : x.kind === 'scooters' ? `${ic('gear')}${nf(x.cc)} cc` : `${ic('battery')}${nf(x.range)} ${t('km')}`;
  return `<div class="lcard"><button data-act="go" data-v="vehicle" data-id="${x.id}" style="display:block;width:100%;text-align:start">
    <div class="ph"><img src="${img(x.photo)}" alt="" loading="lazy"><span class="chip-on-photo">${ic('shield')}${t('insurance_inc')}</span></div>
    <div class="body"><div class="ttl">${esc(x.model)}</div>
    <div class="meta"><span>${ic('calendar')}${nfy(x.year)}</span><span>${spec}</span><span>${ic('pin')}${t('delivery')}</span></div>
    <div class="price num">${money(x.price)} <small>${termSuffix(x.term, 1)}</small></div></div></button>${heart(x.id)}</div>`;
}
const SECTIONS = [
  { k: 'housing', ic: 'home', c: 'palm' }, { k: 'transport', ic: 'car', c: 'sky' }, { k: 'services', ic: 'headset', c: 'date' }, { k: 'ads', ic: 'tag', c: 'date' }, { k: 'parcels', ic: 'box', c: 'clay' },
  { k: 'majlis', ic: 'majlis', c: 'date' }, { k: 'men', ic: 'male', c: 'sky' }, { k: 'women', ic: 'female', c: 'rose' },
  { k: 'family', ic: 'family', c: 'clay' }, { k: 'days', ic: 'calendar', c: 'palm' }, { k: 'mg', ic: 'users', c: 'mg' },
];

/* ---------- views ---------- */
const V = {};

V.home = () => {
  const np = nextPrayer();
  const [cc, rate] = CUR[lang] || CUR.en;
  const per = rate / 3.75;
  const allNew = LV ? lstAll().slice().sort((a, b) => new Date(b.at) - new Date(a.at)) : [];
  const HS = S.homeSec || 'all';
  const homeChips = () => { const secs = ['housing', 'transport', 'services', 'ads'].filter(k => allNew.some(x => x.section === k)); if (secs.length < 2) return ''; return `<div class="homechips">${['all'].concat(secs).map(k => `<button class="${HS === k ? 'on' : ''} hc-${k}" data-act="homesec" data-v="${k}">${k === 'all' ? L(P78.all) : t('s_' + k)}<small class="num">${nf(k === 'all' ? allNew.length : allNew.filter(x => x.section === k).length)}</small></button>`).join('')}</div>`; };
  const featured = LV ? (HS === 'all' ? allNew : allNew.filter(x => x.section === HS)).slice(0, 10) : HOUSING.filter(h => h.featured).concat(TRANSPORT.filter(x => x.featured).slice(0, 2));
  const prow = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].map(k => `<div class="${k === np.nx ? 'on' : ''}">${t(k)}<b class="num">${hm(np.pt[k])}</b></div>`).join('');
  const nextDay = DAYS.map(d => ({ d, left: Math.ceil((new Date(d.date + 'T00:00:00+03:00') - Date.now()) / 864e5) })).filter(x => x.left >= 0)[0];
  return { tabs: true, raw: true, html: `
  <div class="hero hero3 hero5">${skyline()}<div class="hero3-pat" aria-hidden="true"></div><span class="hero-sbar" aria-hidden="true"></span>
    <button class="lang-pill hero2-lang" data-act="go" data-v="lang" aria-label="${esc((LANGS.find(l => l.code === lang) || {}).name)}">${ic('globe')}<span dir="ltr">${esc(lang.toUpperCase())}</span></button>
    <div class="hero3-c hero4" dir="ltr" lang="en">
      <h1 class="hero4-loc">Medina — Saudi Arabia</h1>
      <p class="hero5-tag">Life in Medina, made easy</p></div>
  </div>
  <div class="prayer" id="prayerCard">
    <div class="prayer-head"><span class="prayer-ico">${ic('moon')}</span><div><small>${t('next_prayer')}</small><b>${t(np.nx)} · <span class="num">${hm(np.pt[np.nx])}</span></b></div>
    <div class="cd"><small>${t('in_time')}</small><b class="num" id="cd">${cdTxt(np.left)}</b></div></div>
    <div class="prayer-row">${prow}</div><div class="prayer-note">${t('prayer_note')}</div>
  </div>
  <div class="wrap">
    <div class="bigcats">
      <button class="bigcat" data-act="go" data-v="housing"><img loading="lazy" decoding="async" src="${img('liv1')}" alt=""><span><b>${t('s_housing')}</b><small>${t('s_housing_d')}</small></span></button>
      <button class="bigcat" data-act="go" data-v="transport"><img loading="lazy" decoding="async" src="${img('car2')}" alt=""><span><b>${t('s_transport')}</b><small>${t('s_transport_d')}</small></span></button>
      <button class="bigcat svc" data-act="go" data-v="services"><span class="svc-icons">${['bank', 'box', 'palette', 'car', 'user'].map(i => `<i>${ic(i)}</i>`).join('')}</span><span><b>${XL('svc_title')}</b><small>${XL('svc_home_d')}</small></span></button>
    </div>
    <div class="cats" style="margin-top:18px">${SECTIONS.filter(s => !['housing', 'transport', 'services'].includes(s.k)).map(s => `<button class="cat" data-act="go" data-v="${s.k}"><i class="b-${s.c} c-${s.c}">${s.k === 'mg' && window.mgLogo ? mgLogo('sec') : ic(s.ic)}</i>${t('s_' + s.k)}</button>`).join('')}</div>
    <div class="sec"><h3>${LV ? XL('fresh') : t('featured')}</h3><button data-act="go" data-v="${HS && HS !== 'all' ? HS : 'housing'}">${t('see_all')}</button></div>
    ${LV && featured.length ? homeChips() : ''}
    ${featured.length ? `<div class="hscroll" id="homefresh">${featured.map(x => x.section ? lstCard(x, 1) : x.kind ? trCard(x) : houseCard(x)).join('')}</div>` : `<button class="card" data-act="lstnew" data-v="housing" style="display:flex;gap:12px;align-items:center;width:100%;text-align:start"><i class="addic">${ic('plus')}</i><span><b>${XL('none_yet')}</b><small style="display:block;color:var(--ink-2)">${XL('none_yet_d')}</small></span></button>`}
    ${nextDay ? `<button class="card" data-act="go" data-v="days" style="display:flex;gap:14px;align-items:center;width:100%;text-align:start;margin-top:18px"><span class="prayer-ico" style="background:var(--palm-tint);color:var(--palm)">${ic('calendar')}</span><span style="flex:1;min-width:0"><small style="color:var(--ink-2);font-weight:600;font-size:12px">${t('s_days')}</small><b style="display:block">${esc(L(nextDay.d.name))}</b></span><b class="num" style="color:var(--palm);text-align:end">${nf(nextDay.left)}<small style="display:block;font-size:11px;color:var(--ink-2);font-weight:600">${t('days_left')}</small></b></button>` : ''}
    ${LV ? `<button class="card supcard" data-act="support"><span class="prayer-ico" style="background:var(--date-tint);color:var(--date-2)">${ic('headset')}</span><span class="grow"><b>${XL('support_t')}</b><small>${XL('support_d')}</small></span>${ic('chev', 'flip chev')}</button>` : ''}
    <div class="mini" style="margin-top:12px">
      <div class="card"><h5>${ic('coin')}${t('rate')}</h5><div class="rate-big num">1 ${t('sar')}</div><div class="num" style="font-weight:700;color:var(--palm)">≈ ${nf(per, per < 1 ? 3 : per < 10 ? 2 : 0)} ${cc}</div><div class="rate-small">${t('rate_note')}</div></div>
      <div class="card"><h5>${ic('siren')}${t('emergency')}</h5><div class="em">
        <a href="tel:911">${t('unified')}<b>911</b></a><a href="tel:999">${t('police')}<b>999</b></a><a href="tel:997">${t('ambulance')}<b>997</b></a><a href="tel:998">${t('fire')}<b>998</b></a><a href="tel:993">${t('traffic')}<b>993</b></a></div></div>
    </div>
  </div>` };
};
function homeDocs() {
  if (!S.me) return '';
  const due = docsDue();
  if (due.length) return due.map(({ d, n }) => `<button class="card docalert" data-act="godocs"><i>${ic('clock')}</i><span><b>${esc(L(d.name))} · ${n < 0 ? FXL('expired') : FXL('soon')}</b><small>${n < 0 ? '' : FXL('left_n') + ' <span class="num">' + nf(n) + '</span>'}</small></span>${ic('chev', 'flip chev')}</button>`).join('');
  if (S.docs && Object.keys(S.docs).length) return '';
  return `<button class="card docnew" data-act="godocs"><i>${ic('calendar')}</i><span><b>${FXL('docs_new')}</b><small>${FXL('docs_new_d')}</small><em>${FXL('docs_add')} →</em></span></button>`;
}
function docSheet(k) {
  const d = DOCS.find(x => x.k === k); const v = (S.docs || {})[k] || '';
  const w = sheet(`<h3>${esc(L(d.name))}</h3><p class="note">${FXL('docs_d')}</p>
    <div class="field"><label for="ddate">${FXL('exp_date')}</label><input id="ddate" type="date" value="${esc(v)}"></div>
    <button class="btn green full" style="margin-top:14px" id="dsave">${t('save_l')}</button>${v ? `<button class="btn line full" style="margin-top:10px" id="ddel">${t('remove')}</button>` : ''}`);
  w.querySelector('#dsave').addEventListener('click', () => { const val = w.querySelector('#ddate').value; if (!val) { fieldBad(w, w.querySelector('#ddate'), XL('err_req')); return; } S.docs = S.docs || {}; S.docs[k] = val; save(); w.remove(); toast(L(d.name) + ' ✓'); render(true); });
  const del = w.querySelector('#ddel'); if (del) del.addEventListener('click', () => { delete S.docs[k]; save(); w.remove(); render(true); });
}
const cdTxt = (left) => { const h = Math.floor(left / 60), m = Math.floor(left % 60); return (h ? nf(h) + ':' : '') + (h ? String(m).padStart(2, '0').replace(/\d/g, x => nf(+x)) : nf(m) + ' ' + t('min')); };

/* ---------- listings by residents: housing, transport, services (live) ---------- */
const X3 = (ru, en, ar) => ({ ru, en, ar });
const LX = {
  post_h: X3('Сдать жильё', 'List a home', 'اعرض سكناً'), post_t: X3('Сдать транспорт', 'List a vehicle', 'اعرض مركبة'), post_s: X3('Предложить услугу', 'Offer a service', 'اعرض خدمة'),
  new_h: X3('Новое объявление: жильё', 'New listing: home', 'إعلان جديد: سكن'), new_t: X3('Новое объявление: транспорт', 'New listing: vehicle', 'إعلان جديد: مركبة'), new_s: X3('Новое объявление: услуга', 'New listing: service', 'إعلان جديد: خدمة'),
  res_banner: X3('Объявления размещают сами жители. Каждый автор прошёл проверку личности ✓', 'Listings are posted by residents themselves. Every author has passed an identity check ✓', 'ينشر الإعلانات السكان أنفسهم. كل معلن اجتاز التحقق من الهوية ✓'),
  svc_title: X3('Услуги', 'Services', 'الخدمات'), svc_sub: X3('Предлагают проверенные жители: домашняя еда, трансфер, переводчики и многое другое. Выберите раздел.', 'Offered by verified residents: home food, transfers, translators and much more. Pick a category.', 'يقدّمها سكان موثّقون: أكل بيتي وتوصيل وترجمة والمزيد. اختر القسم.'),
  svc_home_d: X3('От жителей: домашняя еда, трансфер, переводчики и многое другое', 'From residents: home food, transfers, translators and much more', 'من السكان: أكل بيتي وتوصيل وترجمة والمزيد'),
  v_owner: X3('Проверенный автор', 'Verified author', 'معلن موثّق'),
  none_yet: X3('Пока нет объявлений', 'No listings yet', 'لا إعلانات بعد'), none_yet_d: X3('Разместите первое — это бесплатно.', 'Post the first one — it’s free.', 'انشر أول إعلان — مجاناً.'),
  need_vf_t: X3('Нужна верификация', 'Verification needed', 'التحقق مطلوب'),
  need_vf_d: X3('Паспорт нужен только тем, кто зарабатывает на сайте: продаёт, сдаёт жильё или транспорт, предлагает услуги или берёт посылки в дорогу. Подтвердите личность: фото профиля, где видно ваше лицо, и фото паспорта или икамы. Первый раз проверку нужно пройти, находясь в Саудовской Аравии; потом объявления можно выставлять из любой страны. Мы проверим в течение 48 часов. Общаться в чатах и обсуждениях, читать, искать, отдавать даром и писать «Куплю / ищу» можно без проверки.', 'A passport is needed only if you earn through the site: selling, renting out housing or vehicles, offering services or carrying parcels. Confirm your identity: a profile photo showing your face and a photo of your passport or iqama. The first check must be done while you are in Saudi Arabia; after that you can post from any country. We check within 48 hours. Chats and discussions, reading, searching, giving things away and “Wanted” posts work without it.', 'الجواز مطلوب فقط لمن يكسب من الموقع: البيع أو تأجير السكن أو المركبات أو تقديم الخدمات أو نقل الطرود. أكّد هويتك: صورة شخصية يظهر فيها وجهك وصورة الجواز أو الإقامة. يجب إجراء التحقق أول مرة وأنت داخل السعودية، وبعدها يمكنك النشر من أي بلد. نتحقق خلال 48 ساعة. الدردشة والنقاشات والتصفح والبحث والتبرع بالأشياء وإعلانات «أشتري / أبحث» متاحة دون تحقق.'),
  vf_ads_free: X3('Без проверки паспорта можно отдать вещь даром или написать «Куплю / ищу». Чтобы продавать, нужна проверка.', 'Without a passport check you can give things away for free or post “Wanted”. To sell, you need to be verified.', 'دون التحقق من الجواز يمكنك التبرع بالأشياء أو نشر «أشتري / أبحث». للبيع يلزم التحقق.'),
  need_vf_go: X3('Пройти верификацию', 'Get verified', 'ابدأ التحقق'),
  vf_wait: X3('Ваша заявка на проверке — обычно 24–48 часов. Как только подтвердим, вы сможете размещать объявления.', 'Your request is being reviewed — usually within 24–48 hours. Once confirmed, you can post listings.', 'طلبك قيد المراجعة — عادة خلال 24–48 ساعة. بعد التأكيد يمكنك نشر الإعلانات.'),
  term_l: X3('Срок', 'Term', 'المدة'), daily: X3('Посуточно', 'Daily', 'يومي'), monthly: X3('Помесячно', 'Monthly', 'شهري'), yearly: X3('Контракт на год', 'Yearly contract', 'عقد سنوي'),
  htype: X3('Тип жилья', 'Type of home', 'نوع السكن'), h_apt: X3('Квартира', 'Apartment', 'شقة'), h_studio: X3('Студия', 'Studio', 'استوديو'), h_room: X3('Комната', 'Room', 'غرفة'), h_bed: X3('Место в комнате', 'Bed in a shared room', 'سرير في غرفة مشتركة'), h_villa: X3('Вилла или дом', 'Villa or house', 'فيلا أو بيت'),
  aud_l: X3('Для кого', 'For whom', 'لمن'), any: X3('Для всех', 'Anyone', 'للجميع'), walk_l: X3('Пешком до Харама, мин', 'Walk to the Haram, min', 'مشياً إلى الحرم، دقيقة'),
  furn_yes: X3('С мебелью', 'Furnished', 'مفروشة'),
  vkind: X3('Вид транспорта', 'Vehicle type', 'نوع المركبة'), v_car: X3('Автомобиль', 'Car', 'سيارة'), v_sco: X3('Скутер', 'Scooter', 'دباب'), v_esc: X3('Электросамокат', 'E-scooter', 'سكوتر كهربائي'), v_bike: X3('Велосипед', 'Bicycle', 'دراجة هوائية'),
  model_l: X3('Марка и модель', 'Make and model', 'الشركة والطراز'), model_ph: X3('Например: Toyota Camry', 'For example: Toyota Camry', 'مثلاً: تويوتا كامري'), manual: X3('Механика', 'Manual', 'عادي'),
  scat: X3('Вид услуги', 'Type of service', 'نوع الخدمة'), langs_l: X3('Языки, на которых вы говорите', 'Languages you speak', 'اللغات التي تتحدثها'),
  title_l: X3('Заголовок', 'Title', 'العنوان'),
  title_ph_h: X3('Например: 2-комнатная квартира у Харама', 'For example: 2-bedroom flat near the Haram', 'مثلاً: شقة غرفتين قرب الحرم'),
  title_ph_t: X3('Например: Toyota Camry 2022, автомат', 'For example: Toyota Camry 2022, automatic', 'مثلاً: تويوتا كامري 2022 أوتوماتيك'),
  title_ph_s: X3('Например: Переводчик с арабского в больнице', 'For example: Arabic interpreter for hospital visits', 'مثلاً: مترجم عربي لمراجعات المستشفى'),
  desc_l: X3('Описание', 'Description', 'الوصف'),
  desc_ph_h: X3('Где находится (район, ориентир), этаж, сколько до Харама, что есть в квартире, для кого, как заселиться, правила.', 'Where it is (district, landmark), floor, distance to the Haram, what’s inside, who it suits, check-in and house rules.', 'الموقع (الحي، معلم قريب)، الدور، المسافة إلى الحرم، ما يتوفر في الشقة، لمن تناسب، طريقة الدخول والقواعد.'),
  desc_ph_t: X3('Состояние, пробег, что входит (страховка, доставка), документы для аренды, залог, где забрать.', 'Condition, mileage, what’s included (insurance, delivery), documents needed, deposit, pick-up place.', 'الحالة، الممشى، ما يشمله الإيجار (تأمين، توصيل)، المستندات المطلوبة، التأمين المالي، مكان الاستلام.'),
  desc_ph_s: X3('Что именно вы делаете, опыт, в какие часы, где (выезд, на дому, онлайн), что нужно от клиента.', 'What exactly you do, your experience, hours, where (home visits, at your place, online), what you need from the client.', 'ما الذي تقدّمه بالضبط، خبرتك، الأوقات، المكان (زيارة، عندك، عن بعد)، ما تحتاجه من العميل.'),
  price_l: X3('Цена', 'Price', 'السعر'), unit_l: X3('За что', 'Per', 'لكل'),
  u_night: X3('за ночь', 'per night', 'لليلة'), u_fix: X3('Цена', 'Fixed price', 'سعر محدد'), u_day: X3('за день', 'per day', 'لليوم'), u_month: X3('в месяц', 'per month', 'شهرياً'), u_year: X3('в год', 'per year', 'سنوياً'), u_hour: X3('за час', 'per hour', 'للساعة'), u_job: X3('за услугу', 'per service', 'للخدمة'), u_kg: X3('за кг', 'per kg', 'للكيلو'), u_neg: X3('Договорная', 'Negotiable', 'بالاتفاق'),
  photos_l: X3('Фото', 'Photos', 'الصور'), photos_h: X3('До 8 фото. Первое будет на обложке.', 'Up to 8 photos. The first one is the cover.', 'حتى 8 صور. الأولى تظهر كغلاف.'),
  err_title: X3('Напишите заголовок.', 'Add a title.', 'أضف عنواناً.'), err_desc: X3('Опишите подробнее — хотя бы пару предложений.', 'Describe it in more detail — at least a couple of sentences.', 'اكتب وصفاً أوفى — جملتان على الأقل.'),
  err_photo: X3('Добавьте хотя бы одно фото.', 'Add at least one photo.', 'أضف صورة واحدة على الأقل.'), err_price: X3('Укажите цену или выберите «Договорная».', 'Enter a price or choose “Negotiable”.', 'أدخل السعر أو اختر «بالاتفاق».'),
  publish: X3('Опубликовать', 'Publish', 'نشر'), published: X3('Объявление опубликовано', 'Listing published', 'تم نشر الإعلان'),
  my_l: X3('Моё объявление', 'My listing', 'إعلاني'), del_q: X3('Удалить объявление?', 'Delete this listing?', 'حذف الإعلان؟'),
  rules_note: X3('Только честные объявления от себя. Без посредников с чужими фото. Нарушения удаляем, автора блокируем.', 'Only honest listings of your own. No middlemen using other people’s photos. Violations are removed and the author blocked.', 'إعلانات صادقة تخصك فقط. لا وسطاء بصور غيرهم. نحذف المخالفات ونحظر المعلن.'),
  share_site: X3('Поделиться сайтом', 'Share the site', 'شارك الموقع'), share_site_d: X3('Отправьте Nakhlio друзьям в любое приложение', 'Send Nakhlio to friends through any app', 'أرسل نخليو لأصدقائك عبر أي تطبيق'),
  share_site_text: X3('Nakhlio — всё для жизни в Медине: жильё, транспорт, услуги, общение на своём языке.', 'Nakhlio — everything for life in Medina: homes, transport, services and chat in your own language.', 'نخليو — كل ما تحتاجه للحياة في المدينة: سكن ومواصلات وخدمات وتواصل بلغتك.'), copied: X3('Ссылка скопирована', 'Link copied', 'تم نسخ الرابط'),
  geo_t: X3('Только из Саудовской Аравии', 'From Saudi Arabia only', 'من السعودية فقط'), geo_checking: X3('Проверяем, где вы находитесь…', 'Checking where you are…', 'نتحقق من موقعك…'),
  geo_no: X3('Извините, пройти проверку (галочку) можно только находясь в Саудовской Аравии. После проверки объявления и фото можно выставлять из любой страны. Читать и общаться можно отовсюду.', 'Sorry, you can get verified (the ✓) only while you are in Saudi Arabia. Once verified, you can post listings and photos from any country. Reading and chatting work from anywhere.', 'عذراً، لا يمكن الحصول على التوثيق إلا وأنت داخل السعودية. بعد التوثيق يمكنك نشر الإعلانات والصور من أي بلد. القراءة والتواصل متاحان من أي مكان.'),
  geo_seen: X3('Ваш интернет-адрес определяется как:', 'Your internet address shows:', 'عنوانك على الإنترنت يظهر:'),
  geo_gps_q: X3('Ваш интернет-адрес определяется как «{c}». Мобильные операторы часто показывают другой город. Если вы в Медине, подтвердите это геолокацией телефона.', 'Your internet address shows “{c}”. Mobile operators often show another city. If you are in Medina, confirm it with your phone’s location.', 'عنوانك على الإنترنت يظهر «{c}». غالباً ما تُظهر شركات الاتصال مدينة أخرى. إن كنت في المدينة المنورة فأكّد ذلك بموقع هاتفك.'),
  geo_gps_btn: X3('Подтвердить геолокацией', 'Confirm with location', 'التأكيد بالموقع'), geo_gps_denied: X3('Разрешите доступ к геолокации в настройках телефона и попробуйте снова.', 'Allow location access in your phone settings and try again.', 'اسمح بالوصول إلى الموقع في إعدادات الهاتف وحاول مجدداً.'),
  wants: X3('Хочет разместить', 'Wants to post', 'يريد أن ينشر'),
  support_t: X3('Служба поддержки', 'Support', 'الدعم'), support_d: X3('Вопрос, жалоба или идея — ответит администрация Nakhlio', 'A question, complaint or idea — the Nakhlio administration replies', 'سؤال أو شكوى أو فكرة — تردّ إدارة نخليو'),
  mg_need: X3('Сообщения пишутся в Магаме. Включите его — это займёт минуту.', 'Messages are written in Magaam. Turn it on — it takes a minute.', 'تُكتب الرسائل في Magaam. فعّله — يستغرق دقيقة.'),
  about_listing: X3('Здравствуйте! Пишу по объявлению «{t}». ', 'Hello! I’m writing about your listing “{t}”. ', 'مرحباً! أكتب بخصوص إعلانك «{t}». '),
  h_eye: X3('Медина', 'Medina', 'المدينة'), h_title: X3('Ваша жизнь в Медине', 'Your life in Medina', 'حياتك في المدينة'),
  h_sub: X3('Жильё, помощь и общение с теми, кто живёт рядом — на вашем языке', 'Homes, help and friends who live nearby — in your own language', 'سكن ومساعدة وتواصل مع من يعيشون قربك — بلغتك'),
  h_help: X3('Помощь', 'Help', 'مساعدة'), h_talk: X3('Общение', 'Chat', 'تواصل'),
  h3_title: X3('Мусафиры Медины', 'Musafirs of Medina', 'مسافرو المدينة'),
  h3_sub: X3('Мы далеко от дома, но здесь мы вместе', 'Far from home, yet together here', 'بعيدون عن الديار، لكننا هنا معاً'),
  h3_ayah: X3('Помогайте друг другу в благочестии и богобоязненности', 'Help one another in righteousness and piety', 'وتعاونوا على البر والتقوى'),
  h3_ref: X3('Коран · 5:2', 'Quran · 5:2', 'القرآن · ٥:٢'),
  h3_only: X3('Только для тех, кто сейчас в Медине', 'Only for those who are in Medina now', 'فقط لمن هم في المدينة الآن'),
  sr_none_t: X3('По запросу «{q}» пока ничего нет', 'Nothing yet for “{q}”', 'لا يوجد شيء بعد لـ «{q}»'),
  sr_none: X3('На сайте пока нет такого объявления. Попробуйте написать по-другому — короче, одним-двумя словами.', 'There is no such listing on the site yet. Try different words — shorter, one or two words.', 'لا يوجد إعلان كهذا على الموقع بعد. جرّب كلمات أخرى — أقصر، كلمة أو كلمتين.'),
  sr_sec_none: X3('В разделе «{s}» пока нет подходящих объявлений. Загляните позже, посмотрите весь раздел или разместите своё.', 'No matching listings in “{s}” yet. Check back later, browse the whole section or post your own.', 'لا توجد إعلانات مطابقة في «{s}» بعد. عد لاحقاً، أو تصفّح القسم كله، أو أضف إعلانك.'),
  sr_wide: X3('Точных совпадений по «{q}» нет — вот похожие объявления из этого раздела.', 'No exact matches for “{q}” — here are similar listings from this section.', 'لا توجد نتائج مطابقة تماماً لـ «{q}» — إليك إعلانات مشابهة من هذا القسم.'),
  sr_tip: X3('Например, можно искать так:', 'For example, you can search:', 'مثلاً يمكنك البحث هكذا:'),
  sr_secs: X3('Подходящие разделы', 'Matching sections', 'أقسام مناسبة'),
  ex_h: X3('квартира', 'apartment', 'شقة'),
  ex_t: X3('машина', 'car', 'سيارة'),
  ex_s: X3('переводчик', 'translator', 'مترجم'),
  ex_p: X3('посылка', 'parcel', 'طرد'),
  h4_loc: X3('Медина — Саудовская Аравия', 'Medina — Saudi Arabia', 'المدينة المنورة — المملكة العربية السعودية'),
  err_req: X3('Заполните это поле.', 'Fill in this field.', 'املأ هذا الحقل.'),
  fresh: X3('Новые объявления', 'New listings', 'أحدث الإعلانات'),
  count_n: X3('объявл.', 'listings', 'إعلانات'), new_a: X3('Новое объявление', 'New listing', 'إعلان جديد'), post_a: X3('Подать объявление', 'Post a listing', 'أضف إعلاناً'),
  title_ph_a: X3('Например: Диван 3-местный, серый', 'For example: 3-seat sofa, grey', 'مثال: كنبة 3 مقاعد، رمادية'), desc_ph_a: X3('Состояние, размеры, сколько лет пользовались, когда можно забрать', 'Condition, size, how long it was used, when it can be picked up', 'الحالة والمقاسات ومدة الاستخدام وموعد الاستلام'),
  cond_l: X3('Состояние', 'Condition', 'الحالة'), neg_l: X3('Торг уместен', 'Price is negotiable', 'السعر قابل للتفاوض'), neg_s: X3('торг', 'negotiable', 'قابل للتفاوض'),
  urgent_l: X3('Срочно: скоро уезжаю', 'Urgent: leaving soon', 'عاجل: مسافر قريباً'), urgent_tag: X3('Срочно', 'Urgent', 'عاجل'), free_p: X3('Даром', 'Free', 'مجاناً'), posted_l: X3('Опубликовано', 'Posted', 'تاريخ النشر'),
  ads_sub: X3('Вещи от жителей Медины: продать, купить, отдать даром. Выберите раздел.', 'Things from Medina residents: sell, buy or give away. Pick a category.', 'أغراض من سكان المدينة: بيع وشراء وإهداء. اختر القسم.'),
  ads_be_first: X3('Здесь пока пусто. Подайте объявление первым.', 'Nothing here yet. Be the first to post.', 'لا شيء هنا بعد. كن أول من ينشر.'),
  safe_t: X3('Безопасная сделка', 'Safe deal', 'صفقة آمنة'), safe_d: X3(' Встречайтесь в людном месте, сначала посмотрите вещь, потом платите. Не переводите предоплату незнакомым.', ' Meet in a public place, check the item first, then pay. Never send prepayment to strangers.', ' التقِ في مكان عام، افحص الغرض أولاً ثم ادفع. لا تحوّل دفعة مقدمة لغرباء.'),
  sort_new: X3('Новые', 'Newest', 'الأحدث'), sort_cheap: X3('Дешевле', 'Cheapest', 'الأرخص'), sort_exp: X3('Дороже', 'Most expensive', 'الأغلى'),
  ht_1: X3('1-комн.', '1 bedroom', 'غرفة نوم واحدة'), ht_2: X3('2-комн.', '2 bedrooms', 'غرفتا نوم'), ht_3: X3('3+ комн.', '3+ bedrooms', '3 غرف نوم أو أكثر'),
  f_btn: X3('Фильтры', 'Filters', 'الفلاتر'), f_reset: X3('Сбросить', 'Reset', 'إعادة ضبط'), f_show: X3('Показать', 'Show', 'عرض'), f_dist: X3('Район', 'District', 'الحي'), f_any_d: X3('Любой район', 'Any district', 'أي حي'),
  f_pmax: X3('Цена до, SAR', 'Price up to, SAR', 'السعر حتى، ر.س'), f_furn: X3('Мебель', 'Furniture', 'الأثاث'), f_anyv: X3('Неважно', 'Any', 'لا يهم'), f_yfrom: X3('Год выпуска от', 'Year from', 'سنة الصنع من'),
  f_near: X3('До Харама пешком до 15 минут', 'Up to 15 min walk to the Haram', 'حتى 15 دقيقة مشياً إلى الحرم'), sample_tag: X3('Образец', 'Sample', 'نموذج'),
  write_s: X3('Написать', 'Message', 'راسل'), mg_prof: X3('Фото и истории','Photos & stories','الصور والقصص'), smpl_dm: X3('Это образец. Здесь покупатель нажмёт «Написать», и сообщение придёт автору в Magaam.', 'This is a sample. A buyer taps “Message” here and the author gets it in Magaam.', 'هذا نموذج. هنا يضغط المشتري «راسل» فتصل الرسالة إلى صاحب الإعلان في Magaam.'),
  write_mg: X3('Написать в Magaam', 'Message in Magaam', 'راسل في Magaam'), svc_latest: X3('Новые объявления', 'New listings', 'أحدث الإعلانات'), svc_be_first: X3('Здесь пока никого. Предложите эту услугу первым.', 'Nobody here yet. Be the first to offer this service.', 'لا أحد هنا بعد. كن أول من يقدّم هذه الخدمة.'), loading: X3('Загружаем…', 'Loading…', 'جارٍ التحميل…'),
};
const XL = (k) => L(LX[k]);
function fieldBad(w, el, msg) {
  if (!el) return; w.querySelectorAll('.field.bad').forEach(x => x.classList.remove('bad')); w.querySelectorAll('.ferr-in').forEach(x => x.remove());
  const f = el.closest('.field') || el; f.classList.add('bad'); const m = document.createElement('p'); m.className = 'ferr-in'; m.setAttribute('role', 'alert'); m.textContent = msg; f.appendChild(m);
  f.scrollIntoView({ block: 'center', behavior: 'smooth' }); const fc = f.querySelector('input,textarea,select'); if (fc && fc.type !== 'file') setTimeout(() => fc.focus({ preventScroll: true }), 250);
  const clear = () => { f.classList.remove('bad'); m.remove(); f.removeEventListener('input', clear); f.removeEventListener('change', clear); f.removeEventListener('click', clear); };
  f.addEventListener('input', clear); f.addEventListener('change', clear); if (!fc) f.addEventListener('click', clear);
}
const SVCK = [['food', 'kitchen', X3('Домашняя еда', 'Home food', 'أكل بيتي')], ['baking', 'cake', X3('Выпечка и торты', 'Baking & cakes', 'مخبوزات وكعك')],
  ['driver', 'car', X3('Водитель и трансфер', 'Driver & transfer', 'سائق وتوصيل')], ['airport', 'plane', X3('Встреча в аэропорту', 'Airport pick-up', 'استقبال من المطار')],
  ['escort', 'hand', X3('Сопро­вождение', 'Escort & assistance', 'مرافقة ومساعدة')], ['translate', 'translate', X3('Переводчик', 'Translator', 'مترجم')],
  ['guide', 'pin', X3('Гид и зиярат', 'Guide & ziyarah', 'مرشد وزيارات')], ['umrah', 'moon', X3('Помощь с умрой', 'Umrah help', 'مساعدة في العمرة')],
  ['docs', 'contract', X3('Помощь с документами', 'Help with paperwork', 'مساعدة في المعاملات')], ['teach', 'grad', X3('Репетитор и Коран', 'Tutoring & Quran', 'دروس وقرآن')],
  ['kids', 'family', X3('Няня и дети', 'Nanny & kids', 'مربية وأطفال')], ['care', 'medic', X3('Уход за пожилыми', 'Elderly care', 'رعاية كبار السن')],
  ['beauty', 'palette', X3('Красота', 'Beauty', 'تجميل')], ['tailor', 'scissors', X3('Швея и ателье', 'Tailoring', 'خياطة')],
  ['cleaning', 'cleaning', X3('Уборка', 'Cleaning', 'تنظيف')], ['laundry', 'washer', X3('Стирка и глажка', 'Laundry & ironing', 'غسيل وكي')],
  ['repair', 'gear', X3('Ремонт и мастера', 'Repairs & handymen', 'صيانة وحرفيون')], ['moving', 'truck', X3('Переезд и грузчики', 'Moving & movers', 'نقل عفش')],
  ['delivery', 'box', X3('Доставка и покупки', 'Delivery & shopping', 'توصيل ومشتريات')], ['tech', 'laptop', X3('Телефоны и компьютеры', 'Phones & computers', 'جوالات وكمبيوتر')],
  ['photo', 'camera', X3('Фото и видео', 'Photo & video', 'تصوير')], ['design', 'layers', X3('Дизайн и реклама', 'Design & ads', 'تصميم وإعلان')],
  ['events', 'star', X3('Праздники и мероприятия', 'Parties & events', 'حفلات ومناسبات')], ['fitness', 'dumbbell', X3('Спорт и тренер', 'Sport & coaching', 'رياضة ومدرب')],
  ['other', 'dots', X3('Другое', 'Other', 'أخرى')]];
const ADK = [['moving', 'box', X3('Распродажа при отъезде', 'Moving-out sale', 'بيع بسبب السفر')], ['furniture', 'bed', X3('Мебель', 'Furniture', 'أثاث')],
  ['appliances', 'washer', X3('Бытовая техника', 'Home appliances', 'أجهزة منزلية')], ['electronics', 'laptop', X3('Телефоны и электроника', 'Phones & electronics', 'جوالات وإلكترونيات')],
  ['home', 'kitchen', X3('Для дома и кухни', 'Home & kitchen', 'للمنزل والمطبخ')], ['kids', 'family', X3('Детские вещи', 'Kids & baby', 'مستلزمات الأطفال')],
  ['clothes', 'tag', X3('Одежда и абайи', 'Clothes & abayas', 'ملابس وعبايات')], ['books', 'book', X3('Книги и учёба', 'Books & study', 'كتب ودراسة')],
  ['sport', 'dumbbell', X3('Спорт и отдых', 'Sport & leisure', 'رياضة وترفيه')], ['auto', 'gear', X3('Автозапчасти и аксессуары', 'Car parts & accessories', 'قطع غيار وإكسسوارات')],
  ['free', 'heart', X3('Отдам даром', 'Free to give away', 'للإهداء مجاناً')], ['wanted', 'search', X3('Куплю / ищу', 'Wanted', 'مطلوب للشراء')],
  ['other', 'dots', X3('Другое', 'Other', 'أخرى')]];
const adK = (k) => ADK.find(x => x[0] === k) || ADK[ADK.length - 1];
const COND = { new: X3('Новое', 'New', 'جديد'), likenew: X3('Как новое', 'Like new', 'شبه جديد'), used: X3('Б/у', 'Used', 'مستعمل') };
const mgBtnIc = () => (LV && window.mgLogo ? mgLogo('btn') : ic('chat'));
const writeTxt = () => XL('write_s');
const svcK = (k) => SVCK.find(x => x[0] === k) || SVCK[SVCK.length - 1];
const VK = [['cars', 'car', 'v_car'], ['scooters', 'scooter', 'v_sco'], ['escooters', 'kick', 'v_esc'], ['bikes', 'walk', 'v_bike']];
const HT = ['apt', 'studio', 'room', 'bed', 'villa'];
const LST = { housing: [], transport: [], services: [], ads: [] };
const lstAll = () => LST.housing.concat(LST.transport, LST.services, LST.ads);
const htKey = (x) => { const h = (x.d && x.d.htype) || 'apt'; if (h === 'studio') return 'studio'; if (h === 'room' || h === 'bed') return 'room'; if (h === 'villa') return 'villa'; const r = +(x.d && x.d.rooms) || 1; return r >= 3 ? '3' : r === 2 ? '2' : '1'; };
const htLabel = (k) => (k === 'studio' ? XL('h_studio') : k === 'room' ? XL('h_room') : k === 'villa' ? XL('h_villa') : XL('ht_' + k));
const HTF = ['all', 'studio', '1', '2', '3', 'room', 'villa'];
const lstSort = (items, sort) => items.slice().sort((a, b) => sort === 'cheap' ? (a.price ?? 1e12) - (b.price ?? 1e12) : sort === 'exp' ? (b.price ?? -1) - (a.price ?? -1) : new Date(b.at) - new Date(a.at));
const sampleTag = (x) => (x.d && x.d.sample ? `<span class="chip-on-photo sample">${XL('sample_tag')}</span>` : '');
/* filter sheet shared by housing and transport */
function filtSheet(sec) {
  const c = cur(); const dists = distKeys();
  const seg = (k, opts) => `<div class="seg fseg" data-k="${k}">${opts.map(([v, l]) => `<button type="button" class="${(c[k] || '') === v ? 'on' : ''}" data-fv="${v}">${l}</button>`).join('')}</div>`;
  const yrs = []; for (let y = new Date().getFullYear(); y >= 2005; y--) yrs.push(y);
  const w = sheet(`<h3>${XL('f_btn')}</h3>
    <div class="field"><label for="fdist">${XL('f_dist')}</label><select id="fdist"><option value="">${XL('f_any_d')}</option>${dists.map(k => `<option value="${k}" ${c.dist === k ? 'selected' : ''}>${esc(loc(k))}</option>`).join('')}</select></div>
    <div class="field"><label for="fpmax">${XL('f_pmax')}</label><input id="fpmax" type="number" inputmode="numeric" min="0" dir="ltr" value="${esc(c.pmax || '')}" placeholder="—"></div>
    ${sec === 'housing' ? `<div class="field"><label>${XL('f_furn')}</label>${seg('furn', [['', XL('f_anyv')], ['yes', t('furnished')], ['no', t('unfurnished')]])}</div>
    <div class="field"><label>${XL('aud_l')}</label>${seg('aud', [['', XL('f_anyv')], ['families', t('families')], ['singles', t('singles')]])}</div>
    <label class="check" style="display:flex;gap:10px;align-items:center;margin:6px 0 4px"><input type="checkbox" id="fnear" ${c.near === '1' ? 'checked' : ''}> ${XL('f_near')}</label>`
    : `<div class="field"><label for="fyfrom">${XL('f_yfrom')}</label><select id="fyfrom"><option value="">${XL('f_anyv')}</option>${yrs.map(y => `<option value="${y}" ${String(c.yfrom) === String(y) ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
    <div class="field"><label>${t('gearbox')}</label>${seg('gear', [['', XL('f_anyv')], ['auto', t('auto')], ['manual', XL('manual')]])}</div>`}
    <div class="two-btn" style="margin-top:14px"><button class="btn soft" id="freset">${XL('f_reset')}</button><button class="btn primary" id="fgo">${XL('f_show')}</button></div>`);
  const st = {}; w.querySelectorAll('.fseg').forEach(g => { st[g.dataset.k] = c[g.dataset.k] || ''; g.addEventListener('click', (e) => { const b = e.target.closest('[data-fv]'); if (!b) return; st[g.dataset.k] = b.dataset.fv; g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }); });
  const val = (id) => ((w.querySelector('#' + id) || {}).value || '').trim();
  w.querySelector('#freset').onclick = () => { ['dist', 'pmax', 'furn', 'aud', 'near', 'yfrom', 'gear'].forEach(k => delete c[k]); w.remove(); render(); };
  w.querySelector('#fgo').onclick = () => { c.dist = val('fdist'); c.pmax = val('fpmax').replace(/\D/g, ''); Object.assign(c, st); if (sec === 'housing') c.near = (w.querySelector('#fnear') || {}).checked ? '1' : ''; else c.yfrom = val('fyfrom'); w.remove(); render(); };
}
const fCount = (c, sec) => ['dist', 'pmax'].concat(sec === 'housing' ? ['furn', 'aud', 'near'] : ['yfrom', 'gear']).filter(k => c[k]).length;
const fBar = (c, sec) => { const n = fCount(c, sec); const sort = c.sort || 'new';
  return `<div class="fbar"><button class="fbtn ${n ? 'on' : ''}" data-act="filtsheet" data-v="${sec}">${ic('sliders')}${XL('f_btn')}${n ? ` <span class="num">${nf(n)}</span>` : ''}</button><div class="seg fsort">${['new', 'cheap', 'exp'].map(q => `<button class="${q === sort ? 'on' : ''}" data-act="adf" data-v="sort:${q}">${XL('sort_' + q)}</button>`).join('')}</div></div>`; };
const lstFind = (id) => lstAll().find(x => x.id === id);
const lstFromRow = (r, seller, comments, mine) => ({ id: r.id, live: 1, section: r.section, term: r.term || '', cat: r.cat || '', photos: (r.photos || []).filter(Boolean), title: lt(r.title, r.lang), desc: r.descr ? lt(r.descr, r.lang) : '', dist: r.dist || 'central', price: r.price_num, unit: r.unit || 'neg', d: r.details || {}, seller, comments, mine, hidden: r.hidden, at: r.created_at });
const unitTxt = (u) => u === 'neg' || u === 'fix' ? '' : XL('u_' + u);
const lstPrice = (x) => x.section === 'ads' && x.cat === 'free' ? XL('free_p') : x.unit === 'neg' || x.price == null ? XL('u_neg') : money(x.price) + (x.d && x.d.neg ? ' · ' + XL('neg_s') : '');
const sellerVer = (x) => { const p = LV && LV.cached(x.seller.uid); return !!(p && p.verified); };
const lstLoading = () => LV && !(DATA['c:items'] && DATA['c:items'].v);
const P78 = { menu_me: X3('Мой профиль', 'My profile', 'حسابي'), out: X3('Выйти из аккаунта', 'Sign out', 'تسجيل الخروج'), out_q: X3('Выйти из аккаунта? Войти снова можно в любой момент.', 'Sign out? You can sign in again at any time.', 'تسجيل الخروج؟ يمكنك الدخول مجددًا في أي وقت.'), all: X3('Все', 'All', 'الكل') };
const meFirst = () => { const n = S.me && S.me.name ? String(S.me.name).trim().split(/\s+/)[0] : ''; return n.length > 12 ? n.slice(0, 11) + '…' : n; };
const meTab = (on) => S.me ? `<span class="metab${on ? ' on' : ''}">${avatar('@me', 'sm')}</span>` : '';
const secTag = (x) => { const s = x.section; const lbl = s === 'services' ? L(svcK(x.cat)[2]) : s === 'ads' ? L(adK(x.cat)[2]) : t('s_' + s); return `<span class="sectag st-${s}">${esc(lbl)}</span>`; };
function lstCard(x, tag) {
  const ph = x.photos[0]; const s = x.section;
  const meta = s === 'housing' ? `<span>${ic('bed')}${esc(htLabel(htKey(x)))}</span><span>${ic('pin')}${esc(loc(x.dist))}</span>${x.d.walk ? `<span>${ic('walk')}${nf(x.d.walk)} ${t('min')}</span>` : ''}`
    : s === 'transport' ? `${x.d.year ? `<span>${ic('calendar')}${nfy(x.d.year)}</span>` : ''}${x.d.seats ? `<span>${ic('seat')}${nf(x.d.seats)}</span>` : ''}<span>${ic('pin')}${esc(loc(x.dist))}</span>`
    : s === 'ads' ? `${x.d.cond && COND[x.d.cond] ? `<span>${ic('star')}${esc(L(COND[x.d.cond]))}</span>` : ''}<span>${ic('pin')}${esc(loc(x.dist))}</span>`
    : `<span>${ic(svcK(x.cat)[1])}${esc(L(svcK(x.cat)[2]))}</span><span>${ic('pin')}${esc(loc(x.dist))}</span>`;
  const face = ph ? `<img src="${img(ph)}" alt="" loading="lazy">` : `<span class="lph b-date c-date">${ic(s === 'services' ? svcK(x.cat)[1] : s === 'ads' ? adK(x.cat)[1] : s === 'transport' ? 'car' : 'home').replace('<svg', '<svg style="width:44px;height:44px"')}</span>`;
  return `<div class="lcard"><button data-act="go" data-v="lst" data-id="${x.id}" style="display:block;width:100%;text-align:start">
    <div class="ph">${face}${tag ? secTag(x) : ''}${sellerVer(x) ? `<span class="chip-on-photo">${ic('shield')}${XL('v_owner')}</span>` : ''}${x.d && x.d.urgent ? `<span class="chip-on-photo urgent">${XL('urgent_tag')}</span>` : ''}${sampleTag(x)}</div>
    <div class="body"><div class="ttl">${esc(txt(x.title))}</div><div class="meta">${meta}</div>
    <div class="price num">${esc(lstPrice(x))} <small>${esc(unitTxt(x.unit))}</small></div></div></button>${heart(x.id)}</div>`;
}
const lstList = (items, sec) => lstLoading() ? `<p class="note" style="text-align:center;padding:30px 0">${XL('loading')}</p>` : items.length ? `<div class="list">${items.map(lstCard).join('')}</div>`
  : `<div class="empty">${emptyIllus(sec === 'services' ? 'chat' : 'home')}<b>${XL('none_yet')}</b>${XL('none_yet_d')}<div style="margin-top:14px"><button class="btn primary" data-act="lstnew" data-v="${sec}">${ic('plus')}${XL(sec === 'housing' ? 'post_h' : sec === 'transport' ? 'post_t' : 'post_s')}</button></div></div>`;
const postBtn = (sec) => `<button class="ibtn" data-act="lstnew" data-v="${sec}" aria-label="${XL(sec === 'housing' ? 'post_h' : sec === 'transport' ? 'post_t' : 'post_s')}">${ic('plus')}</button>`;
const resBanner = () => `<div class="banner green" style="margin-bottom:12px">${ic('shield')}<div>${XL('res_banner')}</div></div>`;
function liveHousing(p) {
  const c = cur(); const term = p.term || 'daily', ht = p.ht || 'all';
  let items = LST.housing.filter(h => !h.hidden && h.term === term && (ht === 'all' || htKey(h) === ht));
  if (c.dist) items = items.filter(h => h.dist === c.dist);
  if (c.pmax) items = items.filter(h => h.price != null && h.price <= +c.pmax);
  if (c.furn) items = items.filter(h => (c.furn === 'yes') === !!h.d.furnished);
  if (c.aud === 'families') items = items.filter(h => h.d.aud !== 'singles'); if (c.aud === 'singles') items = items.filter(h => h.d.aud !== 'families');
  if (c.near) items = items.filter(h => h.d.walk && h.d.walk <= 15);
  items = lstSort(items, c.sort);
  return { tabs: true, html: topbar(t('s_housing'), { right: postBtn('housing') }) + `<div class="wrap">
    <div class="seg">${['daily', 'monthly', 'yearly'].map(x => `<button class="${x === term ? 'on' : ''}" data-act="term" data-v="${x}">${XL(x)}</button>`).join('')}</div>
    <div class="chips hscroll-chips">${HTF.map(k => `<button class="chip ${k === ht ? 'on' : ''}" data-act="adf" data-v="ht:${k}">${k === 'all' ? t('all') : esc(htLabel(k))}</button>`).join('')}</div>
    ${fBar(c, 'housing')}<div class="count">${nf(items.length)} ${XL('count_n')}</div>${lstList(items, 'housing')}
    <button class="btn soft full" style="margin-top:16px" data-act="lstnew" data-v="housing">${ic('plus')}${XL('post_h')}</button>${resBanner()}</div>` };
}
function liveTransport(p) {
  const c = cur(); const kind = p.kind || 'all', term = p.term || 'all';
  let items = LST.transport.filter(x => !x.hidden && (kind === 'all' || x.cat === kind) && (term === 'all' || x.term === term));
  if (c.dist) items = items.filter(x => x.dist === c.dist);
  if (c.pmax) items = items.filter(x => x.price != null && x.price <= +c.pmax);
  if (c.yfrom) items = items.filter(x => x.d.year && +x.d.year >= +c.yfrom);
  if (c.gear) items = items.filter(x => x.cat === 'cars' && (c.gear === 'manual') === (x.d.gear === 'manual'));
  items = lstSort(items, c.sort);
  return { tabs: true, html: topbar(t('s_transport'), { right: postBtn('transport') }) + `<div class="wrap">
    <div class="chips hscroll-chips" style="padding-top:2px"><button class="chip ${kind === 'all' ? 'on' : ''}" data-act="kind" data-v="all">${t('all')}</button>${VK.map(([k, i, lb]) => `<button class="chip ${k === kind ? 'on' : ''}" data-act="kind" data-v="${k}">${ic(i)}${XL(lb)}</button>`).join('')}</div>
    <div class="seg" style="margin-top:10px">${['all', 'daily', 'monthly', 'yearly'].map(x => `<button class="${x === term ? 'on' : ''}" data-act="term" data-v="${x}">${x === 'all' ? t('all') : t(x)}</button>`).join('')}</div>
    ${fBar(c, 'transport')}<div class="count">${nf(items.length)} ${XL('count_n')}</div>${lstList(items, 'transport')}
    <button class="btn soft full" style="margin-top:16px" data-act="lstnew" data-v="transport">${ic('plus')}${XL('post_t')}</button>${resBanner()}</div>` };
}
function liveAds(p) {
  const all = LST.ads.filter(x => !x.hidden); const cnt = (k) => all.filter(x => x.cat === k).length;
  const c = p.id || '';
  if (c) {
    const k = adK(c); const cond = p.cond || 'all', sort = p.sort || 'new';
    let items = all.filter(x => x.cat === k[0] && (cond === 'all' || (x.d && x.d.cond) === cond));
    items = items.slice().sort((a, b) => sort === 'cheap' ? (a.price ?? 1e12) - (b.price ?? 1e12) : sort === 'exp' ? (b.price ?? -1) - (a.price ?? -1) : new Date(b.at) - new Date(a.at));
    return { tabs: true, html: topbar(L(k[2])) + `<div class="wrap">
    <div class="card svc-top"><span><img loading="lazy" decoding="async" src="img/ads/${k[0]}.jpg" alt="" onerror="this.remove()"></span><div><b>${esc(L(k[2]))}</b><div>${nf(items.length)} ${XL('count_n')}</div></div></div>
    <div class="chips" style="margin-top:12px"><button class="chip ${cond === 'all' ? 'on' : ''}" data-act="adf" data-v="cond:all">${t('all')}</button>${Object.keys(COND).map(q => `<button class="chip ${q === cond ? 'on' : ''}" data-act="adf" data-v="cond:${q}">${esc(L(COND[q]))}</button>`).join('')}</div>
    <div class="seg" style="margin-top:10px">${['new', 'cheap', 'exp'].map(q => `<button class="${q === sort ? 'on' : ''}" data-act="adf" data-v="sort:${q}">${XL('sort_' + q)}</button>`).join('')}</div>
    <div style="margin-top:12px">${items.length ? lstList(items, 'ads') : `<div class="empty">${emptyIllus('chat')}<b>${XL('none_yet')}</b>${XL('ads_be_first')}</div>`}</div>
    <button class="btn primary full" style="margin-top:16px" data-act="lstnew" data-v="ads" data-id="${k[0]}">${ic('plus')}${XL('post_a')}</button></div>` };
  }
  return { tabs: true, html: topbar(t('s_ads')) + `<div class="wrap">
    <div class="card svc-top"><span>${ic('tag')}</span><div><b>${t('s_ads')}</b><div>${XL('ads_sub')}</div></div></div>
    <div class="topics" style="margin-top:14px">${ADK.map(([k, i, n], j) => `<button class="topic" data-act="go" data-v="ads" data-id="${k}"><i class="svc-ph b-${['palm', 'sky', 'date', 'clay', 'rose'][j % 5]} c-${['palm', 'sky', 'date', 'clay', 'rose'][j % 5]}">${ic(i)}<img src="img/ads/${k}.jpg" alt="" loading="lazy" onerror="this.remove()"></i><span>${esc(L(n))}<small class="num">${nf(cnt(k))} ${XL('count_n')}</small></span></button>`).join('')}</div>
    ${all.length ? `<h3 class="svc-h">${XL('svc_latest')}</h3>${lstList(all.slice().sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 6), 'ads')}` : ''}</div>` };
}
function liveServices(p) {
  const all = LST.services.filter(x => !x.hidden); const cnt = (k) => all.filter(x => x.cat === k).length;
  const c = p.id || p.c || '';
  if (c && c !== 'all') {
    const k = svcK(c); const items = all.filter(x => x.cat === k[0]);
    return { tabs: true, html: topbar(L(k[2]), { right: postBtn('services') }) + `<div class="wrap">
    <div class="card svc-top"><span>${ic(k[1])}</span><div><b>${esc(L(k[2]))}</b><div>${nf(items.length)} ${XL('count_n')}</div></div></div>
    ${items.length ? lstList(items, 'services') : `<div class="empty">${emptyIllus('chat')}<b>${XL('none_yet')}</b>${XL('svc_be_first')}</div>`}
    <button class="btn primary full" style="margin-top:16px" data-act="lstnew" data-v="services" data-id="${k[0]}">${ic('plus')}${XL('post_s')}</button></div>` };
  }
  const C = ['palm', 'sky', 'date', 'clay', 'rose'];
  return { tabs: true, html: topbar(XL('svc_title')) + `<div class="wrap">
    <div class="card svc-top"><span>${ic('headset')}</span><div><b>${XL('svc_title')}</b><div>${XL('svc_sub')}</div></div></div>
    <div class="topics" style="margin-top:14px">${SVCK.map(([k, i, n], j) => `<button class="topic" data-act="go" data-v="services" data-id="${k}"><i class="svc-ph b-${C[j % 5]} c-${C[j % 5]}">${ic(i)}<img src="img/svc/${k}.jpg" alt="" loading="lazy" onerror="this.remove()"></i><span>${esc(L(n))}<small class="num">${nf(cnt(k))} ${XL('count_n')}</small></span></button>`).join('')}</div>
    ${all.length ? `<h3 class="svc-h">${XL('svc_latest')}</h3>${lstList(all.slice(0, 6), 'services')}` : ''}</div>` };
}
V.lst = (p) => {
  const x = lstFind(p.id); if (!x) return lstLoading() ? { tabs: true, html: topbar('') + `<p class="note" style="text-align:center;padding:40px">${XL('loading')}</p>` } : V.home();
  const s = x.section, d = x.d;
  const facts = s === 'housing' ? [['home', esc(htLabel(htKey(x))), XL('htype')], ['bed', d.rooms ? nf(d.rooms) : '—', t('rooms')], ['bath', d.baths ? nf(d.baths) : '—', t('baths')], ['users', d.guests ? nf(d.guests) : '—', t('guests')]]
    : s === 'ads' ? [[adK(x.cat)[1], esc(L(adK(x.cat)[2])), t('category')], ['star', d.cond && COND[d.cond] ? esc(L(COND[d.cond])) : '—', XL('cond_l')], ['calendar', x.at ? new Date(x.at).toLocaleDateString(locale(), { day: 'numeric', month: 'short' }) : '—', XL('posted_l')]]
    : s === 'transport' ? [['car', esc(XL(((VK.find(v => v[0] === x.cat) || VK[0])[2]))), XL('vkind')], ['calendar', d.year ? nfy(d.year) : '—', t('year')], ['seat', d.seats ? nf(d.seats) : '—', t('seats')], ['gear', x.cat === 'cars' ? (d.gear === 'manual' ? XL('manual') : t('auto')) : '—', t('gearbox')]]
    : null;
  const head = x.photos.length ? gallery(x.photos, x.id) : `<div class="item-head"><div class="float"><button class="ibtn" data-act="back" aria-label="${t('back')}">${ic('back', 'flip')}</button><span class="fr">${homeBtn()}${heart(x.id).replace('class="heart', 'class="ibtn heart')}</span></div><span class="big-ic">${ic(s === 'services' ? svcK(x.cat)[1] : s === 'ads' ? adK(x.cat)[1] : s === 'transport' ? 'car' : 'home')}</span></div>`;
  const kv = s === 'housing' ? `<div class="block"><h4>${t('terms')}</h4><div class="kv"><div><span>${XL('term_l')}</span><b>${XL(x.term || 'daily')}</b></div><div><span>${XL('aud_l')}</span><b>${d.aud === 'families' ? t('families') : d.aud === 'singles' ? t('singles') : XL('any')} · ${d.furnished ? t('furnished') : t('unfurnished')}</b></div>${d.walk ? `<div><span>${t('near_haram')}</span><b>${nf(d.walk)} ${t('min_walk')}</b></div>` : ''}</div></div>`
    : s === 'transport' && x.term ? `<div class="block"><h4>${t('terms')}</h4><div class="kv"><div><span>${XL('term_l')}</span><b>${XL(x.term)}</b></div></div></div>`
    : s === 'services' && d.langs ? `<div class="block"><h4>${XL('langs_l')}</h4><p>${esc(d.langs)}</p></div>`
    : s === 'ads' ? `<div class="block"><div class="banner">${ic('shield')}<div><b>${XL('safe_t')}</b>${XL('safe_d')}</div></div></div>` : '';
  return { raw: true, cta: x.mine && !d.sample ? null : `<div class="p"><b class="num">${esc(lstPrice(x))}</b><small>${esc(unitTxt(x.unit))}</small></div><button class="btn primary" data-act="${x.mine ? 'smpldm' : 'dm'}" data-v="${esc(who(x.seller.name))}">${mgBtnIc()}${writeTxt()}</button>`, html: head + `
  <div class="sheetbody wrap">
    <span class="tag green">${s === 'services' ? esc(L(svcK(x.cat)[2])) : s === 'ads' ? esc(L(adK(x.cat)[2])) : s === 'transport' ? t('s_transport') : t('s_housing')}</span>${x.mine ? ` <span class="tag gold">${XL('my_l')}</span>` : ''}${d.urgent ? ` <span class="tag rose">${XL('urgent_tag')}</span>` : ''}${d.sample ? ` <span class="tag gold">${XL('sample_tag')}</span>` : ''}
    <h2 class="d-title" style="margin-top:8px">${esc(otx(x, x.title))}</h2>${trNote(x)}
    <div class="d-sub"><span>${ic('pin')}${esc(loc(x.dist))}</span>${sellerVer(x) ? `<span style="color:var(--palm)">${ic('shield')}${XL('v_owner')}</span>` : ''}</div>
    ${facts ? `<div class="facts">${facts.map(([i, v, l]) => `<div class="fact">${ic(i)}<b class="num" style="font-size:13.5px">${v}</b><small>${esc(l)}</small></div>`).join('')}</div>` : ''}
    ${x.desc ? `<div class="block"><h4>${t('description')}</h4><p style="white-space:pre-wrap">${esc(otx(x, x.desc))}</p></div>` : ''}${kv}
    <div class="block"><h4>${t('location')}</h4>${mapBlock(x.dist, `<b>${esc(loc(x.dist))}</b><br>${t('location_note')}`)}</div>
    <div class="block"><h4>${t('seller')}</h4>${sellerCard(x.seller)}</div>
    ${x.mine || isAdmin() ? `<button class="btn soft full" style="margin-top:14px;color:var(--rose)" data-act="lstdel" data-v="${x.id}">${small('x')}${FXL('act_delete')}</button>` : ''}
    ${!x.mine ? `<button class="btn soft full" style="margin-top:10px" data-act="lrep" data-v="item:${x.id}">${small('flag')}${t('report')}</button>` : ''}
    <p class="note" style="margin-top:18px">${t('listing_no')} <b class="num">${x.id.slice(0, 8).toUpperCase()}</b></p>
  </div>` };
};
/* passport check only for people who earn here: selling, renting out, services, carrying parcels.
   Chats, discussions, "give away for free" and "wanted" ads need no passport (owner, 07.12). */
const VF_FREE_ADS = ['free', 'wanted'];
const vfOk = () => { const pr = (LV && LV.profile) || {}; return !!(pr.verified || pr.is_admin || pr.is_owner); };
function adsNew(pre) { if (!LV || !LV.user) return authSheet(); lstSheet('ads', pre); }
async function needVerified(then, purpose) {
  if (!LV || !LV.user) return authSheet();
  const pr = LV.profile || {}; if (pr.verified || pr.is_admin || pr.is_owner) return then();
  const last = await LV.verifyMine().catch(() => null);
  if (last && last.status === 'pending') { sheet(`<h3>${small('shield')} ${XL('need_vf_t')}</h3><p style="line-height:1.55">${XL('vf_wait')}</p><button class="btn green full" data-close>${t('understood')}</button>`); return; }
  const w = sheet(`<h3>${small('shield')} ${XL('need_vf_t')}</h3><p style="line-height:1.55;margin:0 0 14px">${XL('need_vf_d')}</p><button class="btn green full" id="nvgo">${small('check')}${XL('need_vf_go')}</button><button class="btn soft full" style="margin-top:8px" data-close>${t('later')}</button>`);
  w.querySelector('#nvgo').onclick = () => { w.remove(); verifySheet(false, purpose); };
}
function lstSheet(sec, pre) {
  const pr = LV.profile || {}; const freeOnly = sec === 'ads' && !vfOk(); if (freeOnly && !VF_FREE_ADS.includes(pre)) pre = 'free'; const st = { term: sec === 'housing' ? 'daily' : 'daily', cat: sec === 'transport' ? 'cars' : sec === 'services' ? (pre && SVCK.some(x => x[0] === pre) ? pre : 'translate') : sec === 'ads' ? (pre && ADK.some(x => x[0] === pre) ? pre : 'other') : '', unit: sec === 'housing' ? 'night' : sec === 'transport' ? 'day' : sec === 'ads' ? 'fix' : 'hour', cond: 'used' }; const photos = [];
  const segH = (id, opts, on) => `<div class="seg" id="${id}">${opts.map(([v, lb]) => `<button type="button" class="${v === on ? 'on' : ''}" data-v="${v}">${lb}</button>`).join('')}</div>`;
  const units = sec === 'housing' ? ['night', 'month', 'year', 'neg'] : sec === 'transport' ? ['day', 'month', 'year', 'neg'] : sec === 'ads' ? ['fix', 'neg'] : ['hour', 'job', 'day', 'kg', 'neg'];
  const distSel = `<select id="lsd">${distKeys().map(k => `<option value="${k}" ${k === ((S.me && S.me.dist) || 'central') ? 'selected' : ''}>${esc(loc(k))}</option>`).join('')}</select>`;
  const num = (id, label, ph) => `<div class="field"><label for="${id}">${label}</label><input id="${id}" inputmode="numeric" maxlength="4" placeholder="${ph || ''}"></div>`;
  const extra = sec === 'housing' ? `<div class="field"><label>${XL('term_l')}</label>${segH('lsterm', [['daily', XL('daily')], ['monthly', XL('monthly')], ['yearly', XL('yearly')]], 'daily')}</div>
      <div class="field"><label for="lsht">${XL('htype')}</label><select id="lsht">${HT.map(k => `<option value="${k}">${esc(XL('h_' + k))}</option>`).join('')}</select></div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">${num('lsr', t('rooms'), '2')}${num('lsb', t('baths'), '1')}${num('lsg', t('guests'), '4')}</div>
      <div class="field"><label for="lsa">${XL('aud_l')}</label><select id="lsa"><option value="any">${XL('any')}</option><option value="families">${t('families')}</option><option value="singles">${t('singles')}</option></select></div>
      ${num('lsw', XL('walk_l'), '10')}<label class="check"><input type="checkbox" id="lsf" checked><span>${XL('furn_yes')}</span></label>`
    : sec === 'transport' ? `<div class="field"><label>${XL('vkind')}</label>${segH('lscat', VK.map(([k, , lb]) => [k, XL(lb)]), 'cars')}</div>
      <div class="field"><label>${XL('term_l')}</label>${segH('lsterm', [['daily', XL('daily')], ['monthly', XL('monthly')], ['yearly', XL('yearly')]], 'daily')}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${num('lsy', t('year'), '2022')}${num('lss', t('seats'), '5')}</div>
      <div class="field" id="lsgearf"><label>${t('gearbox')}</label>${segH('lsgear', [['auto', t('auto')], ['manual', XL('manual')]], 'auto')}</div>`
    : sec === 'ads' ? `<div class="field"><label for="lsac">${t('category')}</label><select id="lsac">${ADK.filter(x => !freeOnly || VF_FREE_ADS.includes(x[0])).map(([k, , n]) => `<option value="${k}" ${k === st.cat ? 'selected' : ''}>${esc(L(n))}</option>`).join('')}</select></div>
      <div class="field"><label>${XL('cond_l')}</label>${segH('lscond', Object.keys(COND).map(k => [k, L(COND[k])]), 'used')}</div>
      ${freeOnly ? `<div class="banner" style="font-size:12.5px;margin:0 0 12px">${ic('info')}<div>${XL('vf_ads_free')} <button type="button" class="btn soft" style="margin-top:8px" id="lsvf">${small('check')}${XL('need_vf_go')}</button></div></div>` : ''}<label class="check"><input type="checkbox" id="lsneg"><span>${XL('neg_l')}</span></label><label class="check"><input type="checkbox" id="lsurg" ${st.cat === 'moving' ? 'checked' : ''}><span>${XL('urgent_l')}</span></label>`
    : `<div class="field"><label for="lscs">${XL('scat')}</label><select id="lscs">${SVCK.map(([k, , n]) => `<option value="${k}" ${k === st.cat ? 'selected' : ''}>${esc(L(n))}</option>`).join('')}</select></div>
      <div class="field"><label for="lsl">${XL('langs_l')}</label><input id="lsl" maxlength="80" value="${esc((S.me && S.me.langs) || '')}"></div>`;
  const w = sheet(`<h3>${XL(sec === 'housing' ? 'new_h' : sec === 'transport' ? 'new_t' : sec === 'ads' ? 'new_a' : 'new_s')}</h3>
    <div class="field"><label>${XL('photos_l')}${sec === 'services' || (sec === 'ads' && st.cat === 'wanted') ? ` <span class="opt-l">${t('optional')}</span>` : ' *'}</label><div class="lsths" id="lsth"></div><small class="hint">${XL('photos_h')}</small></div>
    ${extra}
    <div class="field"><label for="lst">${XL('title_l')} *</label><input id="lst" maxlength="120" placeholder="${XL('title_ph_' + (sec === 'ads' ? 'a' : sec[0]))}"></div>
    <div class="field"><label for="lsx">${XL('desc_l')} *</label><textarea id="lsx" rows="5" maxlength="3000" placeholder="${XL('desc_ph_' + (sec === 'ads' ? 'a' : sec[0]))}"></textarea></div>
    <div class="field"><label for="lsd">${t('district_l')}</label>${distSel}</div>
    <div class="field"><label for="lsp">${XL('price_l')}, ${t('sar')}</label><div style="display:flex;gap:8px"><input id="lsp" inputmode="decimal" maxlength="9" placeholder="0" style="flex:1"><select id="lsu" style="flex:1">${units.map(u => `<option value="${u}" ${u === st.unit ? 'selected' : ''}>${esc(u === 'neg' ? XL('u_neg') : XL('u_' + u))}</option>`).join('')}</select></div></div>
    <div class="banner" style="font-size:12.5px;margin-top:6px">${ic('info')}<div>${XL('rules_note')}</div></div>
    <p class="ferr" id="lserr" hidden></p><button class="btn green full" style="margin-top:14px" id="lsgo">${XL('publish')}</button>`);
  const thumbs = () => { w.querySelector('#lsth').innerHTML = photos.map((u, i) => `<span class="lsth" style="background-image:url(${u})"><button type="button" data-rm="${i}" aria-label="x">${small('x')}</button></span>`).join('') + (photos.length < 8 ? `<button type="button" class="lsth add" id="lsadd">${ic('camera')}<small class="num">${photos.length}/8</small></button>` : '');
    const a = w.querySelector('#lsadd'); if (a) a.onclick = () => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true; inp.onchange = async () => { for (const f of [...inp.files].slice(0, 8 - photos.length)) { const d = await resizeImg(f, 1600, 0.86); if (d) photos.push(d); } thumbs(); }; inp.click(); };
    w.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { photos.splice(+b.dataset.rm, 1); thumbs(); }); };
  thumbs();
  const wireSeg = (id, key, after) => { const box = w.querySelector('#' + id); if (!box) return; box.querySelectorAll('button').forEach(b => b.onclick = () => { st[key] = b.dataset.v; box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); if (after) after(); }); };
  const unitFor = { daily: sec === 'housing' ? 'night' : 'day', monthly: 'month', yearly: 'year' };
  wireSeg('lsterm', 'term', () => { const u = w.querySelector('#lsu'); if (u && u.value !== 'neg') u.value = unitFor[st.term]; });
  wireSeg('lscat', 'cat', () => { const g = w.querySelector('#lsgearf'); if (g) g.hidden = st.cat !== 'cars'; });
  st.gear = 'auto'; wireSeg('lsgear', 'gear'); wireSeg('lscond', 'cond');
  const vfb = w.querySelector('#lsvf'); if (vfb) vfb.onclick = () => { w.remove(); needVerified(() => lstSheet('ads'), 'ads'); };
  const acs = w.querySelector('#lsac'); if (acs) acs.onchange = () => { st.cat = acs.value; const pf = w.querySelector('#lsp').closest('.field'); pf.hidden = st.cat === 'free'; if (st.cat === 'moving') w.querySelector('#lsurg').checked = true; }; if (acs) acs.onchange();
  const val = (id) => ((w.querySelector('#' + id) || {}).value || '').trim(); const int = (id) => { const n = parseInt(val(id).replace(/\D/g, ''), 10); return isNaN(n) ? null : n; };
  w.querySelector('#lsgo').onclick = async (ev) => { const er = w.querySelector('#lserr'); const fail = (k) => { er.hidden = true; fieldBad(w, w.querySelector({ err_photo: '#lsth', err_title: '#lst', err_desc: '#lsx', err_price: '#lsp' }[k] || '#lst'), XL(k)); };
    const title = val('lst'), desc = val('lsx'), unit = val('lsu'), pv = val('lsp').replace(',', '.'); const price = pv === '' ? null : +pv;
    const freeAd = sec === 'ads' && st.cat === 'free';
    if (!vfOk() && !(sec === 'ads' && VF_FREE_ADS.includes(val('lsac')))) { w.remove(); return needVerified(() => lstSheet(sec), sec); }
    if (sec !== 'services' && !(sec === 'ads' && st.cat === 'wanted') && !photos.length) return fail('err_photo'); if (title.length < 3) return fail('err_title'); if (desc.length < (sec === 'ads' ? 10 : 20)) return fail('err_desc');
    if (!freeAd && unit !== 'neg' && (price == null || isNaN(price) || price <= 0)) return fail('err_price');
    const details = sec === 'housing' ? { htype: val('lsht'), rooms: int('lsr'), baths: int('lsb'), guests: int('lsg'), aud: val('lsa'), walk: int('lsw'), furnished: !!(w.querySelector('#lsf') || {}).checked }
      : sec === 'transport' ? { year: int('lsy'), seats: int('lss'), gear: st.cat === 'cars' ? st.gear : null }
      : sec === 'ads' ? { cond: st.cond, neg: !!(w.querySelector('#lsneg') || {}).checked, urgent: !!(w.querySelector('#lsurg') || {}).checked } : { langs: val('lsl') };
    const cat = sec === 'services' ? val('lscs') : sec === 'ads' ? val('lsac') : sec === 'transport' ? st.cat : (details.htype || 'apt');
    const b = ev.currentTarget; b.disabled = true; b.textContent = '…';
    try { const urls = []; for (const d of photos) urls.push(await LV.upload(d, 'item'));
      const row = await LV.addItem({ kind: 'ad', section: sec, cat, term: sec === 'services' || sec === 'ads' ? null : st.term, title, descr: desc, photos: urls, dist: val('lsd') || 'central', price_num: freeAd ? 0 : unit === 'neg' ? null : price, unit: freeAd ? 'fix' : unit, price: freeAd ? '0 SAR' : unit === 'neg' ? '' : price + ' SAR', details, lang });
      w.remove(); toast(XL('published')); dropData('c:items'); go('lst', { id: row.id });
    } catch (e) { console.warn(e); b.disabled = false; b.textContent = XL('publish'); er.hidden = false; er.textContent = /verify_required/.test(String(e && (e.message || e))) ? XL('need_vf_d') : FXL('send_fail'); } };
}

V.housing = (p) => {
  if (LV) return liveHousing(p);
  setTimeout(() => testNotice('housing'), 60);
  const term = p.term || 'daily'; const f = p.f || 'all';
  let items = HOUSING.filter(h => h.term === term);
  const med = items.map(h => h.price).sort((a, b) => a - b)[Math.floor(items.length / 2)];
  items = items.filter(h => f === 'all' || (f === 'furnished' && h.furnished) || (f === 'unfurnished' && !h.furnished) || (f === 'families' && (h.aud === 'families' || h.aud === 'any')) || (f === 'singles' && (h.aud === 'singles' || h.aud === 'any')) || (f === 'near' && (h.walk || h.km < 3.5)) || (f === 'under' && h.price <= med));
  const chips = ['all', 'near', 'furnished', 'unfurnished', 'families', 'singles'].map(c => `<button class="chip ${c === f ? 'on' : ''}" data-act="filter" data-v="${c}">${t(c === 'near' ? 'near_haram' : c)}</button>`).join('');
  return { tabs: true, html: topbar(t('s_housing')) + `<div class="wrap">
    <div class="seg">${['daily', 'monthly', 'yearly'].map(x => `<button class="${x === term ? 'on' : ''}" data-act="term" data-v="${x}">${t(x)}</button>`).join('')}</div>
    <div class="chips">${chips}</div>
    <div class="count">${nf(items.length)} ${tn('results', items.length)}</div>
    <div class="list">${items.map(houseCard).join('') || emptyBlock()}</div></div>` };
};
V.transport = (p) => {
  if (LV) return liveTransport(p);
  setTimeout(() => testNotice('transport'), 60);
  const kind = p.kind || 'cars', term = p.term || 'daily';
  const items = TRANSPORT.filter(x => x.kind === kind && x.term === term);
  return { tabs: true, html: topbar(t('s_transport')) + `<div class="wrap">
    <div class="chips" style="padding-top:2px">${[['cars', 'car'], ['scooters', 'scooter'], ['escooters', 'kick']].map(([k, i]) => `<button class="chip ${k === kind ? 'on' : ''}" data-act="kind" data-v="${k}">${ic(i)}${t(k)}</button>`).join('')}</div>
    <div class="seg" style="margin-top:10px">${['daily', 'monthly', 'yearly'].map(x => `<button class="${x === term ? 'on' : ''}" data-act="term" data-v="${x}">${t(x)}</button>`).join('')}</div>
    <div class="count">${nf(TRANSPORT.filter(x => x.kind === kind).length)} ${tn('results', TRANSPORT.filter(x => x.kind === kind).length)}</div>
    <div class="list">${items.map(trCard).join('')}</div></div>` };
};
const emptyBlock = (txt, kind) => `<div class="empty">${emptyIllus(kind)}<b>${txt || t('nothing')}</b>${txt ? '' : t('nothing_d')}</div>`;

function gallery(photos, id) {
  return `<div class="gallery"><div class="track" id="gtrack">${photos.map(ph => `<img loading="lazy" decoding="async" src="${img(ph)}" alt="">`).join('')}</div>
    <div class="dots" id="gdots">${photos.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>${photos.length > 1 ? `<button class="gnav prev" data-act="gnav" data-v="-1" aria-label="‹" hidden>${ic('back', 'flip')}</button><button class="gnav next" data-act="gnav" data-v="1" aria-label="›">${ic('chev', 'flip')}</button><span class="gcount num" id="gcount">1 / ${photos.length}</span>` : ''}
    <div class="float"><button class="ibtn" data-act="back" aria-label="${t('back')}">${ic('back', 'flip')}</button><span class="fr">${homeBtn()}${id ? `<button class="ibtn ${isSaved(id) ? 'c-rose' : ''}" data-act="save" data-v="${id}" aria-label="♡">${ic('heart')}</button>` : ''}</span></div></div>`;
}
V.house = (p) => {
  const h = HOUSING.find(x => x.id === p.id);
  const aud = h.aud === 'families' ? t('families') : h.aud === 'singles' ? t('singles') : t('any');
  const facts = [['bed', h.rooms, t('rooms')], ['bath', h.baths, t('baths')], ['users', h.guests, t('guests')], ['layers', h.floor, t('floor')]];
  return { cta: `<div class="p"><b class="num">${money(h.price)}</b><small>${termSuffix(h.term)}</small></div><button class="btn primary" data-act="write" data-v="${h.id}">${ic('chat')}${t('write')}</button>`, raw: true, html: gallery(h.photos, h.id) + `
  <div class="sheetbody wrap">
    <h2 class="d-title">${esc(L(h.title))}</h2>
    <div class="d-sub"><span>${ic('pin')}${esc(loc(h.dist))}</span><span>${ic(h.walk ? 'walk' : 'car')}${h.walk ? `${nf(h.walk)} ${t('min_walk')}` : `${nf(h.km, 1)} ${t('km_haram')}`}</span><span style="color:var(--date-2)">${ic('star')}<b class="num">${nf(h.rating, 1)}</b></span></div>
    <div class="verified">${ic('camera')}${t('verified')}</div>
    <div class="facts">${facts.map(([i, v, l]) => `<div class="fact">${ic(i)}<b class="num">${nf(v)}</b><small>${l}</small></div>`).join('')}</div>
    <div class="block"><h4>${t('description')}</h4><p>${esc(L(h.desc))}</p></div>
    <div class="block"><h4>${t('included')}</h4><div class="amen">${h.amen.map(a => `<span>${ic(a)}${esc(L(AMEN[a]))}</span>`).join('')}</div></div>
    <div class="block"><h4>${t('terms')}</h4><div class="kv">
      <div><span>${t('term_l')}</span><b>${t(h.term)}</b></div><div><span>${t('payment')}</span><b>${esc(L(h.pay))}</b></div>
      <div><span>${t('deposit')}</span><b class="num">${h.dep ? money(h.dep) : '—'}</b></div><div><span>${t('audience')}</span><b>${aud} · ${h.furnished ? t('furnished') : t('unfurnished')}</b></div></div></div>
    <div class="block"><h4>${t('location')}</h4>${mapBlock(h.dist, `<b>${esc(loc(h.dist))}</b> · ${h.walk ? `${nf(h.walk)} ${t('min_walk')}` : `${nf(h.km, 1)} ${t('km_haram')}`}<br>${t('location_note')}`)}</div>
    <div class="block"><h4>${t('reviews')} <span class="tag">${t('review_example')}</span></h4>${REVIEWS.map(r => `<div class="review"><div class="who">${pBtn(r.who, avatar(r.who, 'sm'))}${pBtn(r.who, esc(r.who) + vmark(r.who))}<span class="stars">${ic('star').repeat(r.stars)}</span></div><p>${esc(L(r.text))}</p></div>`).join('')}</div>
    <p class="note" style="margin-top:18px">${t('listing_no')} <b class="num">${h.id}</b></p>
  </div>` };
};
V.vehicle = (p) => {
  const x = TRANSPORT.find(v => v.id === p.id);
  const same = TRANSPORT.filter(v => v.kind === x.kind && v.photo !== x.photo).map(v => v.photo);
  const photos = [x.photo].concat([...new Set(same)].slice(0, 2));
  const facts = x.kind === 'cars' ? [['calendar', nfy(x.year), t('year')], ['gear', t('auto'), t('gearbox')], ['seat', nf(x.seats), t('seats')], ['car', nf(x.km), t('km') + ' ' + termSuffix(x.term, 1)]]
    : x.kind === 'scooters' ? [['calendar', nfy(x.year), t('year')], ['gear', nf(x.cc) + ' cc', t('cc')], ['seat', nf(x.seats), t('seats')], ].concat(x.live ? [] : [['shield', '✓', t('insurance_inc')]])
    : [['calendar', nfy(x.year), t('year')], ['battery', nf(x.range) + ' ' + t('km'), t('range')], ['users', nf(x.seats), t('seats')], ].concat(x.live ? [] : [['shield', '✓', t('insurance_inc')]]);
  const req = x.kind === 'cars' ? t('req_car') : x.kind === 'scooters' ? t('req_sco') : t('req_esc');
  return { cta: `<div class="p"><b class="num">${money(x.price)}</b><small>${termSuffix(x.term, 1)}</small></div><button class="btn primary" data-act="write" data-v="${x.id}">${ic('chat')}${t('write')}</button>`, raw: true, html: gallery(photos, x.id) + `
  <div class="sheetbody wrap">
    <h2 class="d-title">${esc(x.model)}</h2>
    <div class="d-sub"><span>${ic(x.kind === 'cars' ? 'car' : x.kind === 'scooters' ? 'scooter' : 'kick')}${t(x.kind)}</span><span>${ic('calendar')}${t(x.term)}</span>${x.live ? '' : `<span>${ic('pin')}${t('delivery')}</span>`}</div>
    <div class="facts">${facts.map(([i, v, l]) => `<div class="fact">${ic(i)}<b class="num" style="font-size:13.5px">${v}</b><small>${l}</small></div>`).join('')}</div>
    ${x.live ? '' : `<div class="block"><h4>${t('included')}</h4><div class="amen"><span>${ic('shield')}${t('insurance_inc')}</span><span>${ic('pin')}${t('delivery')}</span><span>${ic('headset')}${t('operator')} · 24/7</span></div></div>`}
    <div class="block"><div class="banner">${ic('idcard')}<div><b>${t('requirements')}</b>${req}</div></div></div>
    ${x.live ? '' : `<div class="block"><div class="banner green">${ic('contract')}<div>${t('rental_by')}</div></div></div>`}
    ${x.live && (x.mine || isAdmin()) ? `<button class="btn soft full" style="margin-top:14px;color:var(--rose)" data-act="ldel" data-v="item:${x.id}">${small('x')}${FXL('act_delete')}</button>` : ''}
    ${x.live && !x.mine ? `<button class="btn soft full" style="margin-top:10px" data-act="lrep" data-v="item:${x.id}">${small('flag')}${t('report')}</button>` : ''}
    <p class="note" style="margin-top:18px">${t('listing_no')} <b class="num">${x.live ? x.id.slice(0, 8).toUpperCase() : x.id}</b></p>
  </div>` };
};

/* ---------- site search ---------- */
const SNORM = (x) => String(x || '').toLowerCase().replace(/ё/g, 'е').replace(/[ً-ْٰـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const SSTOP = new Set(['в', 'во', 'на', 'у', 'и', 'с', 'со', 'к', 'по', 'для', 'из', 'от', 'до', 'за', 'или', 'мне', 'нужна', 'нужен', 'нужно', 'нужны', 'ищу', 'где', 'как', 'хочу', 'есть', 'the', 'a', 'an', 'in', 'on', 'at', 'for', 'of', 'to', 'and', 'or', 'near', 'need', 'want', 'looking', 'find', 'with', 'في', 'من', 'على', 'الى', 'إلى', 'عن', 'مع', 'او', 'أو', 'و']);
const SINTENT = {
  housing: ['квартир', 'жиль', 'комнат', 'студи', 'аренд', 'сним', 'снять', 'дом', 'вилл', 'кроват', 'койк', 'отел', 'гостиниц', 'ночлег', 'посуточ', 'apartment', 'flat', 'room', 'studio', 'house', 'housing', 'rent', 'villa', 'bed', 'hotel', 'stay', 'accommodation', 'شقه', 'شقق', 'سكن', 'غرفه', 'استوديو', 'ايجار', 'فيلا', 'فندق', 'سرير', 'فلیٹ', 'کمرہ', 'مکان', 'کرایہ', 'daire', 'oda', 'kiral', 'ev', 'apartemen', 'kamar', 'sewa', 'rumah', 'bilik', 'appartement', 'chambre', 'logement', 'location', 'louer', 'आवास', 'कमरा', 'किराय', 'ফ্ল্যাট', 'বাসা', 'ভাড়া', 'آپارتمان', 'اتاق', 'اجاره', 'خانه'],
  transport: ['машин', 'авто', 'такси', 'самокат', 'скутер', 'мопед', 'велосипед', 'велик', 'прокат', 'водител', 'трансфер', 'car', 'auto', 'taxi', 'scooter', 'bike', 'bicycle', 'driver', 'transfer', 'transport', 'vehicle', 'سياره', 'سيارات', 'تاكسي', 'سكوتر', 'دراجه', 'سائق', 'مواصلات', 'گاڑی', 'ٹیکسی', 'araba', 'taksi', 'mobil', 'motor', 'kereta', 'voiture', 'vélo', 'velo', 'गाड़ी', 'টাক্সি', 'গাড়ি', 'ماشین', 'تاکسی'],
  services: ['услуг', 'трансфер', 'водител', 'домашн', 'торт', 'швея', 'ателье', 'стирк', 'переезд', 'грузчик', 'умр', 'сиделк', 'фотограф', 'дизайн', 'праздник', 'тренер', 'transfer', 'driver', 'home food', 'cake', 'tailor', 'laundry', 'moving', 'umrah', 'elderly', 'photographer', 'design', 'events', 'coach', 'نقل عفش', 'خياط', 'غسيل', 'عمره', 'سائق', 'переводч', 'перевод', 'гид', 'экскурс', 'зиярат', 'сопровожд', 'няня', 'уборк', 'ремонт', 'мастер', 'repair', 'service', 'translator', 'translat', 'guide', 'tour', 'ziyarat', 'escort', 'nanny', 'cleaning', 'cleaner', 'خدمه', 'خدمات', 'مترجم', 'ترجمه', 'مرشد', 'زياره', 'تنظيف', 'صيانه', 'سروس', 'مترجم', 'hizmet', 'çevirmen', 'rehber', 'jasa', 'penerjemah', 'pemandu', 'perkhidmatan', 'traducteur', 'guide', 'सेवा', 'अनुवाद', 'সেবা', 'অনুবাদ', 'خدمت'],
  parcels: ['посылк', 'передач', 'передать', 'груз', 'доставк', 'parcel', 'package', 'deliver', 'courier', 'send', 'طرد', 'شحن', 'توصيل', 'پارسل', 'kargo', 'paket', 'kiriman', 'bungkusan', 'colis', 'पार्सल', 'পার্সেল', 'بسته'],
  ads: ['объявлен', 'продам', 'продаю', 'купить', 'куплю', 'еда', 'выпечк', 'одежд', 'ads', 'sell', 'buy', 'sale', 'food', 'clothes', 'اعلان', 'بيع', 'شراء', 'اكل'],
};
const SEC_OF = { housing: 'housing', transport: 'transport', services: 'services', parcels: 'parcels', ads: 'ads' };
function siteSearch(raw) {
  const qn = SNORM(raw).trim(); const toks = qn.split(/[\s,.;:!?()«»"'\/\\\-–—]+/).filter(w => w && w.length >= 2 && !SSTOP.has(w));
  const stem = (w) => w.length >= 6 ? w.slice(0, w.length - 2) : w.length === 5 ? w.slice(0, 4) : w;
  const intents = new Set(); const rest = [];
  toks.forEach(w => { let hit = false; for (const k in SINTENT) if (SINTENT[k].some(x => w.startsWith(SNORM(x)) || (w.length >= 4 && SNORM(x).startsWith(w)))) { intents.add(k); hit = true; } if (!hit) rest.push(w); });
  const words = (h) => SNORM(h).split(/[\s,.;:!?()«»"'\/\\\-–—]+/).filter(Boolean);
  const has = (ws, w) => { const st = stem(w); return ws.some(x => x.startsWith(st) || (x.length >= 4 && st.startsWith(x))); };
  const GEN = ['квартир', 'жиль', 'аренд', 'сним', 'снять', 'посуточ', 'apartment', 'flat', 'housing', 'rent', 'stay', 'accommodation', 'شقه', 'شقق', 'سكن', 'ايجار', 'машин', 'авто', 'прокат', 'car', 'auto', 'vehicle', 'transport', 'سياره', 'سيارات', 'مواصلات', 'услуг', 'service', 'خدمه', 'خدمات', 'посылк', 'parcel', 'package', 'طرد', 'объявлен', 'ads', 'اعلان'].map(SNORM);
  const gen = (w) => GEN.some(x => w.startsWith(x));
  let mode = 0; const match = (hay, sec) => { const ws = words(hay); const need = mode === 0 ? toks.filter(w => !(intents.has(sec) && gen(w))) : intents.has(sec) ? rest : null; if (!need) return false; if (!need.length) return intents.has(sec); return need.every(w => has(ws, w)); };
  const T = (o) => o ? (typeof o === 'string' ? o : [L(o), o.en, o.ru, o.ar].join(' ')) : '';
  const dn = (k) => T(DIST[k]);
  const secName = (k) => [t('s_' + k), t('s_' + k + '_d')].join(' ');
  const out = { toks, intents: [...intents], groups: [] };
  const add = (sec, items, render) => { if (items.length) out.groups.push({ sec, n: items.length, html: items.map(render).join(''), wide: mode === 1 }); };
  const collect = () => {
  if (LV) {
    ['housing', 'transport', 'services', 'ads'].forEach(sec => add(sec, LST[sec].filter(x => !x.hidden && match([T(x.title), T(x.desc), dn(x.dist), x.cat, sec === 'services' ? T(svcK(x.cat)[2]) : sec === 'ads' ? T(adK(x.cat)[2]) : '', sec === 'transport' ? XL(((VK.find(v => v[0] === x.cat) || VK[0])[2])) : '', sec === 'housing' ? XL('h_' + (x.d.htype || 'apt')) : '', secName(sec)].join(' '), sec)), lstCard));
  } else {
    add('housing', HOUSING.filter(h => match([T(h.title), dn(h.dist), secName('housing')].join(' '), 'housing')), houseCard);
    add('transport', TRANSPORT.filter(x => match([x.model, t(x.kind), secName('transport')].join(' '), 'transport')), trCard);
  }
  add('ads', myAds().concat(ADS).filter(a => !a.hidden && match([T(a.title), T(a.desc), catLabel(a.cat, ADCATS), a.seller && a.seller.name, secName('ads')].join(' '), 'ads')), adRow);
  add('parcels', PARCELS.filter(x => match([x.from, x.to, T(x.desc), secName('parcels')].join(' '), 'parcels')), parcelRow);
  };
  collect(); if (!out.groups.length && intents.size) { mode = 1; collect(); }
  out.secs = SECTIONS.filter(sc => intents.has(sc.k) || (toks.length && toks.every(w => has(words(secName(sc.k) + ' ' + T(LX['s_' + sc.k])), w))));
  return out;
}
const secBtn = (k) => { const sc = SECTIONS.find(x => x.k === k); return `<button class="row-card" data-act="go" data-v="${k}"><span class="thumb b-${sc.c} c-${sc.c}" style="display:flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:16px">${k === 'mg' && window.mgLogo ? mgLogo('sec') : ic(sc.ic).replace('<svg', '<svg style="width:26px;height:26px"')}</span><span class="grow"><span class="ttl" style="display:block">${t('s_' + k)}</span><span class="sub" style="display:block">${t('s_' + k + '_d')}</span></span>${ic('chev', 'flip').replace('<svg', '<svg style="width:18px;height:18px;color:var(--ink-3)"')}</button>`; };
function searchResults(raw) {
  if (LV && lstLoading()) return `<p class="note" style="text-align:center;padding:24px 0">${XL('loading')}</p>`;
  const r = siteSearch(raw); const total = r.groups.reduce((a, g) => a + g.n, 0);
  const secs = r.secs.length ? `<div class="sec"><h3>${XL('sr_secs')}</h3></div><div class="list">${r.secs.map(sc => secBtn(sc.k)).join('')}</div>` : '';
  if (total) return `<div class="count">${nf(total)} ${tn('results', total)}</div>${r.groups.map(g => `<div class="sec"><h3>${t('s_' + g.sec)}</h3><button data-act="go" data-v="${g.sec}">${t('see_all')}</button></div>${g.wide ? `<p class="note" style="margin:-4px 0 10px">${esc(XL('sr_wide').replace('{q}', raw.trim()))}</p>` : ''}<div class="list">${g.html}</div>`).join('')}${secs}`;
  const ex = ['ex_h', 'ex_t', 'ex_s', 'ex_p'].map(k => `<button class="chip" data-act="srq" data-v="${esc(XL(k))}">${esc(XL(k))}</button>`).join('');
  const it = r.intents.filter(k => SEC_OF[k])[0];
  const msg = it ? XL('sr_sec_none').replace('{s}', t('s_' + it)) : XL('sr_none');
  const act = it && ['housing', 'transport', 'services'].includes(it) ? `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:14px"><button class="btn soft" data-act="go" data-v="${it}">${t('s_' + it)}</button><button class="btn primary" data-act="lstnew" data-v="${it}">${ic('plus')}${XL(it === 'housing' ? 'post_h' : it === 'transport' ? 'post_t' : 'post_s')}</button></div>` : it ? `<div style="margin-top:14px"><button class="btn soft" data-act="go" data-v="${it}">${t('see_all')}</button></div>` : '';
  return `<div class="empty srempty">${emptyIllus('search')}<b>${esc(XL('sr_none_t').replace('{q}', raw.trim()))}</b>${esc(msg)}${act}</div><p class="note" style="margin:4px 0 8px;text-align:center">${XL('sr_tip')}</p><div class="srchips">${ex}</div>${secs}`;
}
V.explore = (p) => {
  const q = (p.q || '').trim();
  const res = q ? searchResults(q) : '';
  return { tabs: true, html: topbar(t('catalog'), { noBack: stack.length < 2 }) + `<div class="wrap">
    <label class="search" style="box-shadow:var(--shadow)">${ic('search')}<input id="q2" type="search" value="${esc(p.q || '')}" placeholder="${t('search_ph')}" enterkeyhint="search" aria-label="${t('search_ph')}"></label>
    ${res}
    <div class="sec"><h3>${t('all_sections')}</h3></div>
    <div class="list">${SECTIONS.map(s => `<button class="row-card" data-act="go" data-v="${s.k}"><span class="thumb b-${s.c} c-${s.c}" style="display:flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:16px">${s.k === 'mg' && window.mgLogo ? mgLogo('sec') : ic(s.ic).replace('<svg', '<svg style="width:26px;height:26px"')}</span><span class="grow"><span class="ttl" style="display:block">${t('s_' + s.k)}</span><span class="sub" style="display:block">${t('s_' + s.k + '_d')}</span></span>${ic('chev', 'flip').replace('<svg', '<svg style="width:18px;height:18px;color:var(--ink-3)"')}</button>`).join('')}</div>
  </div>` };
};

/* ---------- community helpers ---------- */
const loc = (k) => (DIST[k] ? L(DIST[k]) : (k || ''));
const who = (n) => (n === '@me' ? t('you') : n === '@nk' ? FXL('nk_admin') : n);
const initial = (n) => esc((String(who(n)).replace(/^Ustaz /, '')[0]) || '?');
const txt = (x) => (typeof x === 'string' ? x : L(x));
const ORIG = {};
const langName = (c) => { try { return new Intl.DisplayNames([locale()], { type: 'language' }).of(c) || c; } catch (e) { return c; } };
const trNote = (x) => { const o = x.title; if (!o || !o.__live || !o.lang || o.lang === lang || !window.LIVE) return ''; const on = !!ORIG[x.id];
  return `<div class="trnote">${ic('translate')}<span>${on ? FXL('tr_orig_on') : FXL('tr_from') + ' ' + esc(langName(o.lang))}</span><button class="link" data-act="trorig" data-v="${x.id}">${on ? FXL('tr_show_tr') : FXL('tr_show_orig')}</button></div>`; };
const otx = (x, o) => (ORIG[x.id] && o && o.__live ? o.t : txt(o));
const catLabel = (k, map) => (map[k] ? L(map[k]) : (k || ''));
const small = (n) => ic(n).replace('<svg', '<svg style="width:15px;height:15px"');
let openC = {}, replyTo = {};
function commentsBlock(key, list, opts) {
  opts = opts || {};
  const all = (list || []).concat(S.cm[key] || []);
  const items = all.map((c) => {
    const mine = c.who === '@me';
    return `<div class="cmt ${c.to ? 'sub' : ''}">${pBtn(c.who, avatar(c.who))}<div class="cb">
      <div class="cw">${pBtn(c.who, `<b>${esc(who(c.who))}</b>${vmark(c.who)}`)}${c.to ? `<span class="to">${small('chev')}${esc(who(c.to))}</span>` : ''}${c.date ? `<small class="num">${c.date}</small>` : ''}</div>
      <p>${esc(txt(c.text))}</p>
      ${mine ? '' : `<div class="ca"><button data-act="reply" data-k="${key}" data-v="${esc(c.who)}">${small('chat')}${t('reply')}</button>${opts.nodm ? '' : `<button data-act="dm" data-v="${esc(c.who)}">${small('send')}${t('dm')}</button>`}${c.cid && LV && c.helped != null ? `<button class="${c.mineH ? 'on' : ''}" data-act="lhelp" data-v="cm:${c.cid}" data-on="${c.mineH ? 1 : 0}">${small('check')}${t('helped')} · <span class="num">${nf(c.helped)}</span></button>` : c.helped != null ? `<span class="num">${small('check')}${nf(c.helped)}</span>` : ''}</div>`}
    </div></div>`;
  }).join('');
  const box = opts.collapsed && !openC[key] ? '' : `<div class="cbox"><div class="rchip" ${replyTo[key] ? '' : 'hidden'}>${t('reply_to')} <b>${esc(who(replyTo[key] || ''))}</b><button data-act="unreply" data-k="${key}" aria-label="${t('close')}">${small('x')}</button></div>
    ${LV && isAdmin() ? `<div class="note" style="margin:0 0 6px;color:var(--palm);font-weight:700">${small('shield')} ${FXL('writing_admin')}</div>` : ''}<div class="crow"><textarea rows="1" data-ck="${key}" placeholder="${t('comment_ph')}" aria-label="${t('comment_ph')}"></textarea><button class="send" data-act="csend" data-k="${key}" aria-label="send">${ic('send', 'flip')}</button></div></div>`;
  return `<div class="cmts">${items}</div>${box}`;
}
const chipsRow = (map, curK, act) => `<div class="chips"><button class="chip ${curK === 'all' ? 'on' : ''}" data-act="${act}" data-v="all">${t('all')}</button>${Object.keys(map).map(k => `<button class="chip ${k === curK ? 'on' : ''}" data-act="${act}" data-v="${k}">${esc(L(map[k]))}</button>`).join('')}</div>`;
const cCount = (x) => (x.comments || []).length + (S.cm['c:' + x.id] || []).length;
const myAds = () => (window.LIVE ? [] : S.myAds || []);

const adRow = (a) => `<button class="row-card" data-act="go" data-v="item" data-id="${a.id}" style="${a.boosted ? 'background:var(--date-tint)' : ''}">${a.photos ? `<span class="thumb"><img src="${img(a.photos[0])}" alt="" loading="lazy"></span>` : `<span class="thumb b-date c-date" style="display:flex;align-items:center;justify-content:center">${ic(a.cat === 'food' ? 'cake' : a.cat === 'free' ? 'heart' : 'tag').replace('<svg', '<svg style="width:30px;height:30px"')}</span>`}<span class="grow">
  <span class="sub" style="display:flex;gap:6px;align-items:center;margin:0 0 3px;flex-wrap:wrap">${esc(catLabel(a.cat, ADCATS))}${a.boosted ? `<span class="tag gold">${t('top')}</span>` : ''}${a.pro ? `<span class="tag green">${t('pro')}</span>` : ''}${a.mine ? `<span class="tag">${t('yours')}</span>` : ''}</span>
  <span class="ttl" style="display:block">${esc(txt(a.title))}</span><span class="sub" style="display:block">${esc(who(a.seller.name))} · ${esc(loc(a.seller.dist))}</span>
  <span style="display:flex;justify-content:space-between;align-items:center;margin-top:5px;gap:8px"><span class="price">${esc(txt(a.price))}</span><span class="sub" style="display:inline-flex;gap:4px;align-items:center;margin:0">${small('chat')}<span class="num">${nf(cCount(a))}</span></span></span></span></button>`;
V.ads = (p) => {
  if (LV) return liveAds(p || {});
  const c = p.c || 'all';
  const items = myAds().concat(ADS).filter(a => c === 'all' || a.cat === c);
  return { tabs: true, html: topbar(t('s_ads'), { right: `<button class="ibtn" data-act="postad" aria-label="${t('ad_post')}">${ic('plus')}</button>` }) + `<div class="wrap">
  <div class="banner green">${ic('lock')}<div>${t('ad_contact_note')}<br>${ST('free_ads')}</div></div>
  ${chipsRow(ADCATS, c, 'c')}
  <div class="count">${nf(items.length)} ${tn('results', items.length)}</div>
  <div class="list">${items.map(adRow).join('') || emptyBlock()}</div>
  <button class="btn primary full" style="margin-top:16px" data-act="postad">${ic('plus')}${t('ad_post')} · ${t('ad_free')}</button></div>` };
};
const HELP_IC = { airport: 'plane', translate: 'translate', elderly: 'hand', tours: 'pin' };
const helpRow = (x) => `<button class="row-card" data-act="go" data-v="item" data-id="${x.id}"><span class="thumb b-palm c-palm" style="display:flex;align-items:center;justify-content:center">${ic(HELP_IC[x.cat]).replace('<svg', '<svg style="width:30px;height:30px"')}</span><span class="grow">
  <span class="sub" style="margin:0 0 3px;display:block">${esc(catLabel(x.cat, HELPCATS))}</span><span class="ttl" style="display:block">${esc(L(x.title))}</span>
  <span class="sub" style="display:block">${esc(who(x.seller.name))} · ${esc(x.seller.langs)} · ${x.seller.rating ? '★ ' + nf(x.seller.rating, 1) : ''}</span>
  <span style="display:flex;justify-content:space-between;align-items:center;margin-top:5px"><span class="price">${esc(L(x.price))}</span><span class="sub" style="display:inline-flex;gap:4px;align-items:center;margin:0">${small('chat')}<span class="num">${nf(cCount(x))}</span></span></span></span></button>`;
V.help = () => V.services();
const parcelRow = (x) => `<button class="row-card" data-act="go" data-v="item" data-id="${x.id}"><span class="thumb b-${x.kind === 'flying' ? 'date c-date' : 'clay c-clay'}" style="display:flex;align-items:center;justify-content:center">${ic(x.kind === 'flying' ? 'plane' : 'box').replace('<svg', '<svg style="width:30px;height:30px"')}</span><span class="grow">
  <span class="ttl" style="display:block">${esc(x.from)} → ${esc(x.to)}</span>
  <span class="sub num" style="display:block">${new Date(x.date).toLocaleDateString(locale(), { day: 'numeric', month: 'long' })} · ${nf(x.kg, 1)} ${t('kg')}${x.what ? ' · ' + esc(L(x.what)) : ''}</span>
  <span class="sub" style="display:flex;justify-content:space-between;margin-top:4px"><span>${esc(who(x.seller.name))} · ${x.seller.rating ? '★ ' + nf(x.seller.rating, 1) : ''}</span><span style="display:inline-flex;gap:4px;align-items:center">${small('chat')}<span class="num">${nf(cCount(x))}</span></span></span></span></button>`;
V.parcels = (p) => {
  const k = p.k || 'flying';
  return { tabs: true, html: topbar(t('s_parcels')) + `<div class="wrap">
  <div class="banner rose">${ic('shield')}<div><b>${t('parcel_rules_t')}</b>${t('parcel_rules')}</div></div>
  <div class="seg" style="margin-top:14px">${['flying', 'need'].map(x => `<button class="${x === k ? 'on' : ''}" data-act="pk" data-v="${x}">${t(x === 'flying' ? 'flying' : 'need_send')}</button>`).join('')}</div>
  <div class="list" style="margin-top:14px">${PARCELS.filter(x => x.kind === k).map(parcelRow).join('')}</div>
  <button class="btn soft full" style="margin-top:16px" data-act="postparcel">${ic('plus')}${t('post_parcel')}</button></div>` };
};
function findItem(id) { return ADS.find(x => x.id === id) || myAds().find(x => x.id === id) || HELP.find(x => x.id === id) || PARCELS.find(x => x.id === id); }
function sellerCard(s) {
  return `<div class="seller">${pBtn(s.name, avatar(s.name, 'lg'))}<div class="grow">${pBtn(s.name, `<b>${esc(who(s.name))}</b>${vmark(s.name)}`)}<small>${t('langs_spoken')}: ${esc(s.langs || '—')}</small><small>${s.rating ? '★ ' + nf(s.rating, 1) + ' · ' : ''}${t('on_since')} ${esc(s.since || '2026')} · ${esc(loc(s.dist))}</small></div></div>`;
}
V.item = (p) => {
  const x = findItem(p.id); if (!x) return LV && !(DATA['c:items'] && DATA['c:items'].v) ? { tabs: true, html: topbar('') + '<p class="note" style="text-align:center;padding:40px">…</p>' } : V.home();
  const kind = PARCELS.includes(x) ? 'parcel' : HELP.includes(x) ? 'help' : 'ad';
  const title = kind === 'parcel' ? `${x.from} → ${x.to}` : txt(x.title);
  const price = kind === 'parcel' ? `${nf(x.kg, 1)} ${t('kg')}` : txt(x.price);
  const cat = kind === 'ad' ? catLabel(x.cat, ADCATS) : kind === 'help' ? catLabel(x.cat, HELPCATS) : t(x.kind === 'flying' ? 'flying' : 'need_send');
  const icn = kind === 'help' ? HELP_IC[x.cat] : x.kind === 'flying' ? 'plane' : 'box';
  const head = x.photos ? gallery(x.photos, null) : `<div class="item-head"><div class="float"><button class="ibtn" data-act="back" aria-label="${t('back')}">${ic('back', 'flip')}</button><span class="fr">${homeBtn()}</span></div><span class="big-ic">${ic(icn)}</span></div>`;
  const sub = kind === 'parcel' ? `<span>${small('calendar')}<span class="num">${new Date(x.date).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' })}</span></span><span>${small('box')}${nf(x.kg, 1)} ${t('kg')}</span>` : `<span>${small('pin')}${esc(loc(x.seller.dist))}</span>`;
  const me = x.seller.name === '@me';
  return { raw: true, cta: me ? null : `<div class="p"><b class="num">${esc(price)}</b><small>${esc(cat)}</small></div><button class="btn primary" data-act="dm" data-v="${esc(who(x.seller.name))}">${mgBtnIc()}${writeTxt()}</button>`, html: head + `
  <div class="sheetbody wrap">
    <span class="tag green">${esc(cat)}</span>
    <h2 class="d-title" style="margin-top:8px">${esc(title)}</h2>
    <div class="d-sub">${sub}</div>
    ${kind === 'parcel' && x.what ? `<div class="verified" style="background:var(--date-tint);color:#5a3c06">${ic('box')}${esc(L(x.what))}</div>` : ''}
    ${x.desc ? `<div class="block"><h4>${t('description')}</h4><p>${esc(txt(x.desc))}</p></div>` : ''}
    ${kind !== 'parcel' ? `<div class="block"><h4>${t('location')}</h4>${mapBlock(x.seller.dist, `<b>${esc(loc(x.seller.dist))}</b><br>${t('location_note')}`)}</div>` : ''}
    ${kind === 'parcel' ? `<div class="block"><div class="banner rose">${ic('shield')}<div><b>${t('parcel_rules_t')}</b>${t('parcel_rules')}</div></div></div>` : ''}
    <div class="block"><h4>${t('seller')}</h4>${sellerCard(x.seller)}</div>
    <div class="block"><h4>${t('comments_t')} <span class="num" style="color:var(--ink-3)">${nf(cCount(x))}</span></h4>${commentsBlock('c:' + x.id, x.comments)}</div>
    <p class="note" style="margin-top:18px">${t('listing_no')} <b class="num">${x.id}</b></p>
  </div>` };
};

const TOPIC_IC = { iqama: 'idcard', bank: 'bank', sim: 'sim', insurance: 'medic', licence: 'car', ejar: 'contract', travel: 'train', study: 'grad', places: 'pin', doctors: 'medic' };
const TOPIC_C = ['palm', 'date', 'sky', 'rose', 'clay'];
const postsFor = (k) => (window.LIVE ? [] : S.posts[k] || []).concat(POSTS[k] || []);
function postHtml(pst, i, k) {
  if (pst.id && LV) { const key = 'f:' + pst.id; const n = (pst.a || []).length; const mine = pst.who === '@me';
    return `<div class="post ${pst.hidden ? 'hid' : ''}"><div class="who">${pBtn(pst.who, avatar(pst.who, 'sm'))}${pBtn(pst.who, `<b style="color:var(--ink)">${esc(who(pst.who))}</b>${vmark(pst.who)}`)}<span class="num">· ${pst.date}</span><span class="tag ${pst.q ? 'gold' : 'green'}">${pst.q ? t('q_tag') : t('e_tag')}</span></div>
    <p>${esc(txt(pst.text))}</p>${pst.text.lang && pst.text.lang !== lang ? `<span class="mgtr" style="margin:0 0 6px">${small('translate')}${t('auto_tr')}</span>` : ''}
    <div class="acts">${mine ? `<span class="hlself">${ic('check')}${t('helped')} · <span class="num">${nf(pst.helped)}</span></span>` : `<button class="${pst.mineH ? 'on' : ''}" data-act="lhelp" data-v="forum:${pst.id}" data-on="${pst.mineH ? 1 : 0}">${ic('check')}${t('helped')} · <span class="num">${nf(pst.helped)}</span></button>`}
    <button data-act="comment" data-k="${key}">${ic('chat')}${t('comment')} · <span class="num">${nf(n)}</span></button>
    ${mine ? '' : `<button data-act="dm" data-v="${esc(pst.who)}" aria-label="${t('dm')}" title="${t('dm')}">${ic('send')}</button>`}
    ${mine || isAdmin() ? `<button class="rep" data-act="ldel" data-v="forum:${pst.id}" aria-label="${FXL('act_delete')}" title="${FXL('act_delete')}">${ic('x')}</button>` : `<button class="rep" data-act="lrep" data-v="forum:${pst.id}" aria-label="${t('report')}" title="${t('report')}">${ic('flag')}</button>`}</div>
    ${n || openC[key] ? `<div class="thread">${commentsBlock(key, pst.a, { collapsed: true })}</div>` : ''}</div>`; }
  const id = k + ':' + i; const hl = S.helped[id];
  if (S.reported[id]) return '';
  const key = 'p:' + id; const n = (pst.a || []).length + (S.cm[key] || []).length;
  return `<div class="post"><div class="who">${pBtn(pst.who, avatar(pst.who, 'sm'))}${pBtn(pst.who, `<b style="color:var(--ink)">${esc(who(pst.who))}</b>${vmark(pst.who)}`)}${pst.date ? `<span class="num">· ${pst.date}</span>` : ''}<span class="tag ${pst.q ? 'gold' : 'green'}">${pst.q ? t('q_tag') : t('e_tag')}</span></div>
    <p>${esc(txt(pst.text))}</p>
    <div class="acts"><button class="${hl ? 'on' : ''}" data-act="helped" data-v="${id}">${ic('check')}${t('helped')} · <span class="num">${nf((pst.helped || 0) + (hl ? 1 : 0))}</span></button>
    <button data-act="comment" data-k="${key}">${ic('chat')}${t('comment')} · <span class="num">${nf(n)}</span></button>
    ${pst.who !== '@me' ? `<button data-act="dm" data-v="${esc(pst.who)}" aria-label="${t('dm')}" title="${t('dm')}">${ic('send')}</button>` : ''}
    <button class="rep" data-act="report" data-v="${id}" aria-label="${t('report')}" title="${t('report')}">${ic('flag')}</button></div>
    ${n || openC[key] ? `<div class="thread">${commentsBlock(key, pst.a, { collapsed: true })}</div>` : ''}</div>`;
}
V.majlis = () => {
  if (!S.rulesOk) setTimeout(rulesSheet, 250);
  return { tabs: true, html: topbar(t('s_majlis')) + `<div class="wrap">
  <div class="card" style="background:var(--palm);color:#fff;display:flex;gap:14px;align-items:center"><span style="width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;flex:none">${ic('majlis').replace('<svg', '<svg style="width:28px;height:28px"')}</span><div><b style="font-size:17px">${t('s_majlis')}</b><div style="opacity:.85;font-size:13.5px">${t('majlis_tag')}</div></div></div>
  <button class="banner" style="margin-top:12px;width:100%;text-align:start" data-act="rules">${ic('info')}<div><b>${t('rules_title')}</b>${t('rules_text').split('<br>')[0]}</div></button>
  <div class="topics" style="margin-top:14px">${TOPICS.map((k, i) => `<button class="topic" data-act="go" data-v="topic" data-id="${k}"><i class="b-${TOPIC_C[i % 5]} c-${TOPIC_C[i % 5]}">${ic(TOPIC_IC[k])}</i><span>${t('t_' + k)}<small class="num">${nf(postsFor(k).length)} · ${nf(postsFor(k).reduce((a, p) => a + (p.a || []).length, 0))} ${tn('answers', postsFor(k).reduce((a, p) => a + (p.a || []).length, 0))}</small></span></button>`).join('')}</div>
  </div>` };
};
const admBan = () => `<div class="banner" style="font-size:12.5px;margin-bottom:12px">${ic('shield')}<div>${FXL('adm_invis')}</div></div>`;
V.topic = (p) => {
  const k = p.id; const posts = postsFor(k);
  return { tabs: true, html: topbar(t('t_' + k)) + `<div class="wrap narrow">
  ${isAdmin() ? admBan() : `<div class="two-btn"><button class="btn green" data-act="compose" data-v="q" data-id="${k}">${ic('majlis')}${t('ask_q')}</button><button class="btn primary" data-act="compose" data-v="e" data-id="${k}">${ic('book')}${t('share_exp')}</button></div>`}
  ${OFFICIAL[k] ? `<div class="banner green" style="margin-top:12px">${ic('shield')}<div><b>${t('official')}</b>${OFFICIAL[k]}</div></div>` : ''}
  <div style="margin-top:14px">${posts.length ? posts.map((x, i) => postHtml(x, i, k)).join('') : emptyBlock(t('majlis_tag'), 'chat')}</div></div>` };
};
V.family = () => ({ tabs: true, html: topbar(t('s_family')) + `<div class="wrap narrow">
  <div class="banner green">${ic('family')}<div>${t('s_family_d')}</div></div>
  ${isAdmin() ? `<div style="margin-top:12px">${admBan()}</div>` : `<div class="two-btn" style="margin-top:12px"><button class="btn green" data-act="compose" data-v="q" data-id="family">${ic('majlis')}${t('ask_family')}</button><button class="btn primary" data-act="compose" data-v="e" data-id="family">${ic('book')}${t('share_exp')}</button></div>`}
  <div style="margin-top:14px">${(window.LIVE ? [] : S.posts.family || []).concat(FAMILY).map((x, i) => postHtml(x, i, 'family')).join('')}</div></div>` });

const allEvents = () => MEN_EVENTS.concat(WOMEN_EVENTS);
function eventCard(e, full) {
  const g = e.live ? e.mineG : S.going[e.id]; const n = e.going + (g ? 1 : 0); const cn = (e.comments || []).length + (S.cm['e:' + e.id] || []).length;
  return `<div class="event"><div class="top"><span class="date">${ic('calendar')}</span><div style="flex:1;min-width:0"><b>${esc(L(e.title))}</b><small>${esc(L(e.when))}</small><small>${small('pin')} ${esc(e.where)}</small><small>${t('event_org')}: ${pBtn(e.org, `<b style="color:var(--palm)">${esc(who(e.org))}</b>`)}</small></div></div>
    <div class="progress"><i style="width:${Math.min(100, n / e.need * 100)}%"></i></div>
    <div class="foot"><span class="num">${nf(n)} / ${nf(e.need)} ${t('going_n')}</span>${full ? '' : `<button class="btn sm soft" data-act="go" data-v="event" data-id="${e.id}">${small('chat')}<span class="num">${nf(cn)}</span></button>`}<button class="btn sm ${g ? 'green' : 'primary'}" data-act="going" data-v="${e.id}">${g ? ic('check') : '✋'} ${t('going')}</button></div></div>`;
}
function spaceView(which) {
  const rooms = which === 'men' ? MEN_ROOMS : WOMEN_ROOMS, events = which === 'men' ? MEN_EVENTS : WOMEN_EVENTS;
  const col = which === 'men' ? 'sky' : 'rose';
  const k = (cur().k) || 'rooms';
  const last = (r) => { const m = r.msgs[r.msgs.length - 1]; return m ? `${m.who}: ${L(m.text)}` : ''; };
  const wt = watching(which);
  return { tabs: true, html: topbar(t('s_' + which)) + `<div class="wrap">
    ${wt ? `<div class="banner" style="font-size:12.5px;margin-bottom:12px">${ic('shield')}<div>${FXL('watch_mode')}</div></div>` : isAdmin() ? admBan() : ''}
    <div class="seg">${['rooms', 'events'].map(x => `<button class="${x === k ? 'on' : ''}" data-act="spk" data-v="${x}">${t(x === 'rooms' ? 'rooms_title' : 'events')}</button>`).join('')}</div>
    <div style="margin-top:14px" class="${k === 'rooms' ? 'rooms-grid' : 'list'}">${k === 'rooms' ? rooms.map(r => `<button class="room" data-act="go" data-v="room" data-id="${which}:${r.id}"><i class="b-${col} c-${col}">${ic(r.icon)}</i><span class="grow"><b>${esc(L(r.name))}</b><small>${esc(last(r))}</small></span><em class="num">${nf(r.n)}</em></button>`).join('') : events.map(e => eventCard(e)).join('')}</div>
    ${k === 'events' && !wt && !isAdmin() ? `<button class="btn soft full" style="margin-top:14px" data-act="${LV ? 'levent' : 'toastdemo'}" data-v="${which}">${ic('plus')}${t('create_event')}</button>` : ''}
  </div>` };
}
const PLEDGE = {
  intro_women: { ru: 'Это пространство только для женщин. Мужчинам входить сюда запрещено.', en: 'This space is for women only. Men are not permitted to enter.', ar: 'هذه المساحة للنساء فقط، ولا يجوز للرجال دخولها.' },
  intro_men: { ru: 'Это пространство только для мужчин. Женщинам входить сюда запрещено.', en: 'This space is for men only. Women are not permitted to enter.', ar: 'هذه المساحة للرجال فقط، ولا يجوز للنساء دخولها.' },
  title: { ru: 'Напоминание перед входом', en: 'A reminder before you enter', ar: 'تذكير قبل الدخول' },
  q1: { ar: 'وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ ۚ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا', ru: '«Не следуй тому, чего не знаешь. Воистину, слух, зрение и сердце — обо всём этом будет спрошено»', en: '“Do not follow that of which you have no knowledge. Indeed, the hearing, the sight and the heart — about all of these one will be questioned.”', src: { ru: 'Коран, сура аль-Исра, 17:36 (смысловой перевод)', en: 'Quran, Al-Isra 17:36 (meaning)', ar: 'سورة الإسراء، الآية 36' } },
  q2: { ar: 'لَعَنَ رَسُولُ اللَّهِ ﷺ الْمُتَشَبِّهِينَ مِنَ الرِّجَالِ بِالنِّسَاءِ، وَالْمُتَشَبِّهَاتِ مِنَ النِّسَاءِ بِالرِّجَالِ', ru: '«Посланник Аллаха ﷺ проклял мужчин, уподобляющихся женщинам, и женщин, уподобляющихся мужчинам»', en: '“The Messenger of Allah ﷺ cursed men who imitate women and women who imitate men.”', src: { ru: 'Сахих аль-Бухари, 5885', en: 'Sahih al-Bukhari 5885', ar: 'صحيح البخاري، 5885' } },
  q3: { ar: 'مَنْ غَشَّنَا فَلَيْسَ مِنَّا', ru: '«Кто обманывает нас — тот не из нас»', en: '“Whoever deceives us is not one of us.”', src: { ru: 'Сахих Муслим, 101', en: 'Sahih Muslim 101', ar: 'صحيح مسلم، 101' } },
  oath_women: { ru: 'Я — женщина. Аллах свидетель моим словам.', en: 'I am a woman. Allah is witness to my words.', ar: 'أنا امرأة، والله شاهد على ما أقول.' },
  oath_men: { ru: 'Я — мужчина. Аллах свидетель моим словам.', en: 'I am a man. Allah is witness to my words.', ar: 'أنا رجل، والله شاهد على ما أقول.' },
  enter: { ru: 'Войти', en: 'Enter', ar: 'دخول' },
  leave: { ru: 'Вернуться назад', en: 'Go back', ar: 'رجوع' },
};
S.pledge = S.pledge || {};
function pledgeView(which) {
  const col = which === 'men' ? 'sky' : 'rose';
  const q = (k) => `<figure class="ayah"><p class="ar" dir="rtl" lang="ar">${PLEDGE[k].ar}</p>${lang !== 'ar' ? `<p class="tr">${esc(L(PLEDGE[k]))}</p>` : ''}<figcaption>${esc(L(PLEDGE[k].src))}</figcaption></figure>`;
  return { tabs: true, html: topbar(t('s_' + which)) + `<div class="wrap narrow"><div class="card pledge">
    <span class="pl-ic b-${col} c-${col}">${ic(which === 'men' ? 'male' : 'female')}</span>
    <h2>${esc(L(PLEDGE.title))}</h2><p class="pl-intro">${esc(L(PLEDGE['intro_' + which]))}</p>
    ${q('q1')}${q('q2')}${q('q3')}
    <label class="check"><input type="checkbox" id="oath"><span><b>${esc(L(PLEDGE['oath_' + which]))}</b></span></label>
    <button class="btn green full" style="margin-top:16px" id="oathgo" data-act="oath" data-v="${which}" disabled>${esc(L(PLEDGE.enter))}</button>
    <button class="btn soft full" style="margin-top:10px" data-act="back">${esc(L(PLEDGE.leave))}</button>
  </div></div>` };
}
const blocked = (which, key) => ({ tabs: true, html: topbar(t('s_' + which)) + `<div class="wrap"><div class="empty">${emptyIllus('lock')}<b>${t(key)}</b></div></div>` });
V.men = () => {
  if (!S.me) return guestLock(t('s_men'), t('spaces_guest'));
  if (S.me.gender !== 'm' && !isOwner()) return blocked('men', 'men_only');
  if (!S.pledge.men && !isOwner()) return pledgeView('men');
  return spaceView('men');
};
V.women = () => {
  if (!S.me) return guestLock(t('s_women'), t('spaces_guest'));
  if (S.me.gender !== 'f' && !isOwner()) return blocked('women', 'women_only_m');
  if (!S.pledge.women && !isOwner()) return pledgeView('women');
  return spaceView('women');
};
V.event = (p) => {
  const e = allEvents().find(x => x.id === p.id); if (!e) return { tabs: true, html: topbar('') + '<p class="note" style="text-align:center;padding:40px">…</p>' };
  return { tabs: true, html: topbar(L(e.title)) + `<div class="wrap narrow">${eventCard(e, true)}
    <div class="block"><h4>${t('comments_t')}</h4>${commentsBlock('e:' + e.id, e.comments)}</div></div>` };
};
V.room = (p) => {
  const [sp, id] = p.id.split(':'); const r = (sp === 'men' ? MEN_ROOMS : WOMEN_ROOMS).find(x => x.id === id);
  const mine = (LV ? [] : (S.rooms && S.rooms[p.id]) || []).map(m => typeof m === 'string' ? { who: '@me', text: m } : m);
  const msgs = r.msgs.concat(mine);
  const bub = msgs.map(m => m.who === '@me'
    ? `<div class="bubble me">${m.to ? `<span class="rto">${small('chev')}${esc(who(m.to))}</span>` : ''}${esc(txt(m.text))}</div>`
    : `<div class="msg">${pBtn(m.who, avatar(m.who))}<div class="bubble op">${pBtn(m.who, `<b class="nm">${esc(m.who)}${vmark(m.who)}</b>`)}${m.to ? `<span class="rto">${small('chev')}${esc(who(m.to))}</span>` : ''}${esc(txt(m.text))}<div class="ma">${LV && m.mid ? (isAdmin() ? `<button data-act="ldel" data-v="room:${m.mid}">${FXL('act_delete')}</button>${m.uid && m.who !== '@nk' ? `<button data-act="admuser" data-v="${m.uid}">${FXL('act_ban')}</button>` : ''}` : m.who === '@nk' ? '' : `<button data-act="lrep" data-v="room:${m.mid}" data-a="${m.uid || ''}">${t('report')}</button>`) : ''}${m.who === '@nk' ? '' : `<button data-act="rreply" data-v="${esc(m.who)}">${t('reply')}</button><button data-act="dm" data-v="${esc(m.who)}">${t('dm')}</button>`}</div></div></div>`).join('');
  const wt = watching(sp); const asA = LV && isAdmin();
  const asBar = LV && isAdmin() ? `<div class="banner ${asA ? 'green' : ''}" style="font-size:12.5px">${ic('shield')}<div style="flex:1">${FXL('adm_invis')}</div></div>` : '';
  return { composer: 'room', html: topbar(L(r.name), { right: `<span class="tag green num">${nf(r.n)} ${tn('members', r.n)}</span>` }) + `<div class="wrap chat-wrap">
    <div class="banner" style="font-size:12.5px">${ic(wt ? 'shield' : 'info')}<div>${wt ? FXL('watch_mode') : t('room_rule')}</div></div>${asBar}
    <div class="msg"><span class="av" style="padding:0;overflow:hidden;background:none">${logo()}</span><div class="bubble op"><b class="nm">${t('operator')}</b>${t('room_hello')}</div></div>
    ${bub}
  </div>` };
};

V.days = () => ({ tabs: true, html: topbar(t('days_title')) + `<div class="wrap">
  <div class="banner green">${ic('calendar')}<div>${t('weekend_note')}</div></div>
  <div class="list" style="margin-top:14px">${DAYS.map(d => { const left = Math.ceil((new Date(d.date + 'T00:00:00+03:00') - Date.now()) / 864e5); return `<div class="event"><div class="top"><span class="date" style="flex-direction:column;width:58px;height:58px;font-weight:800;line-height:1.05"><span class="num" style="font-size:19px">${nf(new Date(d.date).getDate())}</span><span style="font-size:11px">${new Date(d.date).toLocaleDateString(locale(), { month: 'short' })}</span></span><div style="flex:1;min-width:0"><b>${esc(L(d.name))}</b><small>${esc(L(d.note))}</small>${d.moon ? `<small style="color:var(--ink-3)">≈ ${t('approx')}</small>` : ''}</div><b class="num" style="color:var(--palm);text-align:end;flex:none">${nf(Math.max(0, left))}<small style="font-size:11px;color:var(--ink-2)">${t('days_left')}</small></b></div></div>`; }).join('')}</div></div>` });

/* ---------- registration & profiles ---------- */
const REGX = {
  en: { reg_title: 'Create your profile', reg_sub: 'One minute, no passwords. Your e-mail is never shown to other people.', step: 'Step', of: 'of', phone_l: 'Phone number', phone_ph: '5X XXX XXXX', get_code: 'Get the code', code_title: 'Enter the code', code_sub: 'We sent an SMS to', demo_code: 'Demo: the code is 1234', code_l: 'Code from SMS', change_num: 'Change number', resend: 'Send again', name_l: 'Your name', name_ph: 'How should people call you?', email_l: 'E-mail', gender_l: 'I am', male: 'a man', female: 'a woman', gender_note: 'Needed for the men’s and women’s spaces. Not shown on your profile.', photos_l: 'Profile photo', photos_hint: 'One photo. For the ✓ badge it must clearly show your face.', add: 'Add', about_l: 'About me', about_ph: 'For example: from Kazan, in Medina with my family, I bake cakes to order', job_l: 'What I do', job_ph: 'For example: student, electrician, home baker', optional: 'optional', next: 'Continue', finish: 'Done — open Nakhlio', err_phone: 'Enter the number without the country code: 9–10 digits.', err_code: 'The code has 4 digits. Demo code: 1234.', err_name: 'Enter your name, at least 2 letters.', err_email: 'Check the e-mail: it should look like name@mail.com', err_gender: 'Choose one option.', edit_profile: 'Edit profile', logout: 'Log out', save_l: 'Save', saved_ok: 'Profile saved', v_phone: 'Phone verified', v_email: 'E-mail verified', v_nakhlio: 'Checked by Nakhlio', since_l: 'On Nakhlio since', reviews_l: 'Reviews', listings_l: 'Listings', no_listings: 'No listings yet', no_reviews: 'No reviews yet', report_user: 'Report', profile_l: 'Profile', district_l: 'District', langs_l: 'Languages', men_only: 'This space is for men only', women_only_m: 'This space is for women only', main_photo: 'main', remove: 'Remove', men_lock: 'For verified men only', men_lock_text: 'To keep this space safe, a male moderator confirms every member with a short voice call. It takes 2 minutes.', auth_t: 'Sign in or sign up to continue', auth_d: 'You can browse without signing up. To write, reply, comment and post ads — create a profile in 1 minute. No passwords.', create_profile: 'Sign in or sign up', later: 'Later', guest_d: 'Browse freely. Create a profile to write messages, comment and post ads.', chats_guest: 'Your messages will appear here after you create a profile.', spaces_guest: 'This space is for members only. Create a profile to join.' },
  ru: { reg_title: 'Создайте профиль', reg_sub: 'Одна минута, без паролей. Ваш e-mail никогда не показывается другим людям.', step: 'Шаг', of: 'из', phone_l: 'Номер телефона', phone_ph: '5X XXX XXXX', get_code: 'Получить код', code_title: 'Введите код', code_sub: 'Мы отправили SMS на', demo_code: 'Демо: код 1234', code_l: 'Код из SMS', change_num: 'Изменить номер', resend: 'Отправить ещё раз', name_l: 'Ваше имя', name_ph: 'Как к вам обращаться?', email_l: 'E-mail', gender_l: 'Я', male: 'мужчина', female: 'женщина', gender_note: 'Нужно для мужского и женского пространства. В профиле не показывается.', photos_l: 'Фото профиля', photos_hint: 'Одно фото. Для галочки ✓ на нём должно быть хорошо видно ваше лицо.', add: 'Добавить', about_l: 'О себе', about_ph: 'Например: из Казани, в Медине с семьёй, пеку торты на заказ', job_l: 'Чем занимаюсь', job_ph: 'Например: студент, электрик, домашний кондитер', optional: 'по желанию', next: 'Дальше', finish: 'Готово — открыть Nakhlio', err_phone: 'Введите номер без кода страны: 9–10 цифр.', err_code: 'Код — 4 цифры. Демо-код: 1234.', err_name: 'Введите имя, хотя бы 2 буквы.', err_email: 'Проверьте e-mail: он должен быть вида name@mail.com', err_gender: 'Выберите вариант.', edit_profile: 'Редактировать профиль', logout: 'Выйти', save_l: 'Сохранить', saved_ok: 'Профиль сохранён', v_phone: 'Телефон подтверждён', v_email: 'E-mail подтверждён', v_nakhlio: 'Проверен Nakhlio', since_l: 'На Nakhlio с', reviews_l: 'Отзывы', listings_l: 'Объявления', no_listings: 'Пока нет объявлений', no_reviews: 'Пока нет отзывов', report_user: 'Пожаловаться', profile_l: 'Профиль', district_l: 'Район', langs_l: 'Языки', men_only: 'Этот раздел только для мужчин', women_only_m: 'Этот раздел только для женщин', main_photo: 'главное', remove: 'Убрать', men_lock: 'Только для проверенных мужчин', men_lock_text: 'Чтобы здесь было безопасно, модератор-мужчина подтверждает каждого участника коротким голосовым звонком. Это 2 минуты.', auth_t: 'Войдите или зарегистрируйтесь, чтобы продолжить', auth_d: 'Смотреть можно без регистрации. Чтобы писать, отвечать, комментировать и размещать объявления — создайте профиль за 1 минуту. Без паролей.', create_profile: 'Войти или зарегистрироваться', later: 'Позже', guest_d: 'Смотрите всё свободно. Чтобы писать, комментировать и размещать объявления — создайте профиль.', chats_guest: 'Ваши сообщения появятся здесь после того, как вы создадите профиль.', spaces_guest: 'Этот раздел только для участников. Создайте профиль, чтобы войти.' },
  ar: { reg_title: 'أنشئ ملفك الشخصي', reg_sub: 'دقيقة واحدة بدون كلمات مرور. بريدك لا يظهر للآخرين أبداً.', step: 'الخطوة', of: 'من', phone_l: 'رقم الجوال', phone_ph: '5X XXX XXXX', get_code: 'أرسل الرمز', code_title: 'أدخل الرمز', code_sub: 'أرسلنا رسالة إلى', demo_code: 'تجريبي: الرمز 1234', code_l: 'رمز التحقق', change_num: 'تغيير الرقم', resend: 'إعادة الإرسال', name_l: 'اسمك', name_ph: 'بماذا يناديك الناس؟', email_l: 'البريد الإلكتروني', gender_l: 'أنا', male: 'رجل', female: 'امرأة', gender_note: 'مطلوب لمساحة الرجال ومساحة النساء، ولا يظهر في ملفك.', photos_l: 'صورة الملف', photos_hint: 'صورة واحدة. للحصول على علامة ✓ يجب أن يظهر وجهك بوضوح.', add: 'إضافة', about_l: 'نبذة عني', about_ph: 'مثال: من قازان، أعيش في المدينة مع عائلتي وأخبز الكيك حسب الطلب', job_l: 'ماذا أعمل', job_ph: 'مثال: طالب، كهربائي، صانعة حلويات', optional: 'اختياري', next: 'متابعة', finish: 'تم — افتح نخليو', err_phone: 'أدخل الرقم بدون رمز الدولة: 9–10 أرقام.', err_code: 'الرمز 4 أرقام. الرمز التجريبي: 1234.', err_name: 'أدخل اسمك، حرفان على الأقل.', err_email: 'تحقق من البريد: يجب أن يكون مثل name@mail.com', err_gender: 'اختر أحد الخيارين.', edit_profile: 'تعديل الملف', logout: 'تسجيل الخروج', save_l: 'حفظ', saved_ok: 'تم حفظ الملف', v_phone: 'الجوال موثّق', v_email: 'البريد موثّق', v_nakhlio: 'موثّق من نخليو', since_l: 'في نخليو منذ', reviews_l: 'التقييمات', listings_l: 'الإعلانات', no_listings: 'لا توجد إعلانات بعد', no_reviews: 'لا توجد تقييمات بعد', report_user: 'إبلاغ', profile_l: 'الملف', district_l: 'الحي', langs_l: 'اللغات', men_only: 'هذه المساحة للرجال فقط', women_only_m: 'هذه المساحة للنساء فقط', main_photo: 'رئيسية', remove: 'حذف', men_lock: 'للرجال الموثّقين فقط', men_lock_text: 'حفاظاً على الأمان، يؤكد مشرف كل عضو بمكالمة صوتية قصيرة مدتها دقيقتان.', auth_t: 'أنشئ ملفك للمتابعة', auth_d: 'يمكنك التصفح بدون تسجيل. للمراسلة والرد والتعليق ونشر الإعلانات أنشئ ملفك خلال دقيقة، بدون كلمات مرور.', create_profile: 'الدخول أو التسجيل', later: 'لاحقاً', guest_d: 'تصفّح بحرية. أنشئ ملفك للمراسلة والتعليق ونشر الإعلانات.', chats_guest: 'ستظهر رسائلك هنا بعد إنشاء ملفك.', spaces_guest: 'هذه المساحة للأعضاء فقط. أنشئ ملفك للدخول.' },
};
for (const k in REGX) Object.assign(I18N[k], REGX[k]);
for (const k of ['ru', 'en', 'ar']) { I18N[k].s_services = LX.svc_title[k]; I18N[k].s_services_d = LX.svc_home_d[k]; }
const CODES = [['+966', 'SA'], ['+7', 'RU / KZ'], ['+92', 'PK'], ['+62', 'ID'], ['+60', 'MY'], ['+90', 'TR'], ['+880', 'BD'], ['+91', 'IN'], ['+98', 'IR'], ['+20', 'EG'], ['+998', 'UZ'], ['+33', 'FR'], ['+44', 'UK'], ['+1', 'US']];
let reg = { step: 1, code: '+966', phone: '', errs: {} };
const AV_C = ['b-palm c-palm', 'b-date c-date', 'b-sky c-sky', 'b-rose c-rose', 'b-clay c-clay'];
const avCls = (n) => { let h = 0; for (const ch of String(n)) h = (h * 31 + ch.charCodeAt(0)) % 997; return AV_C[h % AV_C.length]; };
const WOMEN = ['Amina', 'Gulnara', 'Sana', 'Maryam', 'Mariam', 'Olga', 'Fatima', 'Leyla', 'Kamila', 'Siti', 'Aisha', 'Ayesha', 'Nur', 'Zaynab', 'Zainab', 'Aliya', 'Farida', 'Zarina', 'Svetlana'];
const isWoman = (n) => /@$/.test(n) ? !!(S.me && S.me.gender === 'f') : n === '@me' ? !!(S.me && S.me.gender === 'f') : WOMEN.includes(n);
const AVBG = ['#E2EFEA', '#FBF0DC', '#E3F0F7', '#F8E6EC', '#F7E7DF', '#EDE7F6'];
const SKIN = ['#E8C3A0', '#D9A77F', '#B98462', '#8D5E42', '#F1D3B8'];
const CLOTH = ['#0F5C4C', '#2F7DA8', '#B8613F', '#5B6C66', '#7A4E8C', '#C2577A', '#1F3B4D'];
function avatarSvg(n) {
  let h = 7; for (const ch of String(n)) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  const bg = AVBG[h % AVBG.length], skin = SKIN[(h >>> 3) % SKIN.length], cl = CLOTH[(h >>> 5) % CLOTH.length];
  if (isWoman(n)) {
    const hj = CLOTH[(h >>> 7) % CLOTH.length];
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${bg}"/><path d="M8 64c2-14 12-21 24-21s22 7 24 21z" fill="${hj}"/><path d="M14 40c0-13 8-24 18-24s18 11 18 24c0 6-3 10-6 12H20c-3-2-6-6-6-12z" fill="${hj}"/><ellipse cx="32" cy="34" rx="9" ry="11" fill="${skin}"/><path d="M21 31c1-8 5-12 11-12s10 4 11 12c-3-5-7-7-11-7s-8 2-11 7z" fill="${hj}" opacity=".85"/></svg>`;
  }
  const hat = (h >>> 9) % 3, beard = (h >>> 11) % 2;
  const head = hat === 0 ? `<path d="M19 30c0-9 6-15 13-15s13 6 13 15c-4-2-8-3-13-3s-9 1-13 3z" fill="#fff"/><path d="M15 31c3 9 6 17 9 22l3-20zM49 31c-3 9-6 17-9 22l-3-20z" fill="#fff"/><rect x="18" y="26" width="28" height="4" rx="2" fill="#2b2b2b"/>`
    : hat === 1 ? `<path d="M22 25a10 9 0 0 1 20 0z" fill="#fff"/><path d="M22 25h20" stroke="#d8d0c2" stroke-width="1.5"/>`
    : `<path d="M22 26c0-7 4-11 10-11s10 4 10 11c-3-3-6-4-10-4s-7 1-10 4z" fill="#2b2b2b"/>`;
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${bg}"/><path d="M8 64c2-14 12-20 24-20s22 6 24 20z" fill="${cl}"/><rect x="28" y="38" width="8" height="8" fill="${skin}"/><ellipse cx="32" cy="32" rx="9.5" ry="11" fill="${skin}"/>${beard ? `<path d="M23 34c1 8 5 12 9 12s8-4 9-12c-2 3-5 4-9 4s-7-1-9-4z" fill="#3a2a20"/>` : ''}${head}</svg>`;
}
function avatar(n, size) {
  if (n === '@nk') return `<span class="av ${size || ''}" style="padding:0;overflow:hidden;background:none">${logo()}</span>`;
  if (window.LIVE && n !== '@me' && LV.byName(n)) return liveAv(LV.byName(n).id, size);
  const me = n === '@me' && S.me;
  const ph = me && S.me.photos && S.me.photos[0];
  return ph ? `<span class="av ${size || ''}" style="background:url(${ph}) center/cover"></span>` : `<span class="av ill ${size || ''}">${avatarSvg(n === '@me' && S.me ? S.me.name + '@' : n)}</span>`;
}
function resizeImg(file, max, q) {
  return new Promise((res) => {
    const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => {
      const k = Math.min(1, (max || 1600) / Math.max(im.width, im.height)); const c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      res(c.toDataURL('image/jpeg', q || 0.85)); }; im.onerror = () => res(null); im.src = fr.result; }; fr.onerror = () => res(null); fr.readAsDataURL(file);
  });
}
const fieldErr = (k) => reg.errs[k] ? `<span class="ferr">${ic('info')}${t(reg.errs[k])}</span>` : '';
function profileForm(d, forEdit) {
  const photos = d.photos || [];
  return `
    <div class="field"><label for="rname">${t('name_l')} *</label><input id="rname" value="${esc(d.name || '')}" placeholder="${t('name_ph')}" autocomplete="given-name">${fieldErr('name')}</div>
    <div class="field"><label for="remail">${t('email_l')} *</label><input id="remail" type="email" inputmode="email" value="${esc(d.email || '')}" placeholder="name@mail.com" autocomplete="email">${fieldErr('email')}</div>
    ${forEdit ? '' : `<div class="field"><label>${t('gender_l')} *</label><div class="seg gsel"><button type="button" class="${d.gender === 'm' ? 'on' : ''}" data-g="m">${t('male')}</button><button type="button" class="${d.gender === 'f' ? 'on' : ''}" data-g="f">${t('female')}</button></div><small class="hint">${t('gender_note')}</small>${fieldErr('gender')}</div>`}
    <div class="field"><label>${t('photos_l')} <span class="opt-l">${t('optional')}</span></label>
      <div class="pgrid">${[0].map(i => photos[i] ? `<div class="pslot" style="background-image:url(${photos[i]})">${i === 0 ? `<span class="pmain">${t('main_photo')}</span>` : ''}<button type="button" class="prm" data-rm="${i}" aria-label="${t('remove')}">${ic('x')}</button></div>` : `<label class="pslot empty">${ic('camera')}<span>${t('add')}</span><input type="file" accept="image/*" data-pi="${i}" hidden></label>`).join('')}</div>
      <small class="hint">${t('photos_hint')}</small></div>
    <div class="field"><label for="rjob">${t('job_l')} <span class="opt-l">${t('optional')}</span></label><input id="rjob" value="${esc(d.job || '')}" placeholder="${t('job_ph')}"></div>
    <div class="field"><label for="rabout">${t('about_l')} <span class="opt-l">${t('optional')}</span></label><textarea id="rabout" rows="3" placeholder="${t('about_ph')}">${esc(d.about || '')}</textarea></div>
    <div class="field"><label for="rdist">${t('district_l')} <span class="opt-l">${t('optional')}</span></label><select id="rdist"><option value="">—</option>${distKeys().map(k => `<option value="${k}" ${d.dist === k ? 'selected' : ''}>${esc(loc(k))}</option>`).join('')}</select></div>`;
}
function bindProfileForm(scope, d) {
  scope.querySelectorAll('input, textarea').forEach(el => el.addEventListener('input', () => { const fe = el.parentElement.querySelector('.ferr'); if (fe) fe.remove(); }));
  scope.querySelectorAll('.gsel button').forEach(b => b.addEventListener('click', () => { const fe = b.closest('.field').querySelector('.ferr'); if (fe) fe.remove(); }));
  scope.querySelectorAll('.gsel button').forEach(b => b.addEventListener('click', () => { d.gender = b.dataset.g; scope.querySelectorAll('.gsel button').forEach(x => x.classList.toggle('on', x === b)); }));
  scope.querySelectorAll('input[data-pi]').forEach(inp => inp.addEventListener('change', async () => { const f = inp.files[0]; if (!f) return; const u = await resizeImg(f); if (!u) return; d.photos = [u]; collect(scope, d); reg.errs = {}; d._rerender(); }));
  scope.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => { d.photos.splice(+b.dataset.rm, 1); collect(scope, d); reg.errs = {}; d._rerender(); }));
}
function collect(scope, d) {
  const v = (id) => { const el = scope.querySelector('#' + id); return el ? el.value.trim() : ''; };
  d.name = v('rname'); d.email = v('remail'); d.job = v('rjob'); d.about = v('rabout'); d.dist = v('rdist');
}
function validate(d, forEdit) {
  const e = {};
  if (!d.name || d.name.length < 2) e.name = 'err_name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email || '')) e.email = 'err_email';
  if (!forEdit && !d.gender) e.gender = 'err_gender';
  return e;
}
const LV = window.LIVE || null;
const meFrom = (pr) => ({ id: pr.id, live: true, name: pr.name, gender: pr.gender, about: pr.about || '', job: pr.job || '', dist: pr.dist || '', photos: pr.photo_url ? [pr.photo_url] : [], langs: pr.ui_lang ? langName(pr.ui_lang) : '', since: (pr.created_at || '').slice(0, 4), email: LV ? LV.email() : '', phone: (S.me && S.me.phone) || '', admin: !!pr.is_admin, owner: !!pr.is_owner, verified: !!pr.verified, banned: !!pr.banned, faceid: S.me && S.me.faceid });
const DATA = {};
function want(key, fn) { const d = DATA[key]; if (d && d.v !== undefined && Date.now() - d.t < 20000) return d.v; if (!d || !d.p) { DATA[key] = Object.assign(d || {}, { p: fn().then(v => { DATA[key] = { v, t: Date.now() }; render(); }).catch(e => { DATA[key] = { v: d ? d.v : null, t: Date.now() }; console.warn(e); }) }); } return d ? d.v : undefined; }
const dropData = (prefix) => Object.keys(DATA).forEach(k => { if (!prefix || k.startsWith(prefix)) delete DATA[k]; });
const liveMsg = (m) => ({ from: m.sender === (LV && LV.user && LV.user.id) || (LV && m.sender === LV.SYS && isAdmin()) ? 'me' : 'op', text: m.body, lang: m.lang || '', mid: m.id, who: m.sender });
const pname = (uid) => ((LV && LV.cached(uid)) || {}).name || '…';
function liveAv(uid, size) { const pr = LV && LV.cached(uid); return pr && pr.photo_url ? `<span class="av ${size || ''}" style="background:url(${pr.photo_url}) center/cover"></span>` : `<span class="av ill ${size || ''}">${avatarSvg((pr && pr.name) || uid || '?')}</span>`; }
async function liveSyncChats(force) {
  if (!LV || !LV.user || !S.me) return; if (!force && liveSyncChats.t && Date.now() - liveSyncChats.t < 15000) return; liveSyncChats.t = Date.now();
  try {
    const { all } = await LV.myChats(); const me = LV.user.id; const old = {};
    for (const k of Object.keys(S.chats)) if (S.chats[k].live && !k.startsWith('O:')) { old[k] = S.chats[k]; delete S.chats[k]; }
    all.forEach(c => {
      if (c.kind === 'dm' && c.user1 !== me && c.user2 !== me) return;
      const k = c.kind === 'dm' ? 'D:' + (c.user1 === me ? c.user2 : c.user1) : c.user1 === me ? (c.topic || 'support') : 'A:' + c.id;
      const o = old[k] && old[k].cid === c.id ? old[k] : null;
      S.chats[k] = { live: true, cid: c.id, kind: c.kind, topic: c.topic, user1: c.user1, t: new Date(c.last_at).getTime(), msgs: o && o.full ? o.msgs : c.last ? [liveMsg(c.last)] : [], full: o && o.full };
    });
    save(); if (['chats', 'operator'].includes(cur().v) && !document.querySelector('.sheet-wrap')) render();
  } catch (e) { console.warn(e); }
}
function loadChat(key) { const c = S.chats[key]; if (!c || !c.live) return; LV.messages(c.cid).then(ms => { c.msgs = ms.map(liveMsg); c.full = true; save(); if (cur().v === 'chat' && cur().id === key) { render(); setTimeout(scrollEnd, 30); } }).catch(e => console.warn(e)); }
function onLiveMessage(m) {
  if (!LV || !LV.user || m.sender === LV.user.id || (m.sender === LV.SYS && isAdmin())) return;
  const key = Object.keys(S.chats).find(k => S.chats[k].cid === m.chat_id);
  if (!key) { if (isOwner()) return liveSyncChats(); return liveSyncChats(true); }
  const c = S.chats[key]; if (c.msgs.some(x => x.mid === m.id)) return;
  chime();
  if (key.startsWith('O:')) { c.msgs.push(liveMsg(m)); if (cur().v === 'chat' && cur().id === key) render(); return; }
  c.msgs.push(liveMsg(m)); c.t = Date.now(); save();
  if (document.querySelector('.sheet-wrap')) return;
  if (cur().v === 'chat' && cur().id === key) { render(); setTimeout(scrollEnd, 30); } else if (['chats', 'operator'].includes(cur().v)) render();
  else toast((key.startsWith('D:') ? pname(key.slice(2)) : t('operator')) + ': ' + String(m.body).slice(0, 60));
}
function trMsg(m) { if (!LV || !m.lang || m.lang === lang || m.from === 'me') return; if (m.tr || m.trTried) return; m.trTried = true; LV.translate(m.text, m.lang, lang).then(tr => { if (tr) { m.tr = tr; save(); if (cur().v === 'chat') render(); } }); }
function applyLive(pr) {
  S.hadAcc = 1;
  for (const k of Object.keys(S.chats)) if (!S.chats[k].live) delete S.chats[k];
  if (pr) { S.me = meFrom(pr); if (pr.ui_lang && pr.ui_lang !== lang && LANGS.some(l => l.code === pr.ui_lang)) { lang = pr.ui_lang; S.lang = lang; } LV.onMessage(onLiveMessage); liveSyncChats(true); }
  else if (S.me) delete S.me;
  save();
}
/* ---------- notifications: soft sound, app-icon badge, push ---------- */
const VAPID = 'BEMztm5XWSXhQxs20u7R8q_sAa9HUhI7MoJs5MHXO-KXn6T4QKfF3NzaKNiigdrdDiQQub8knOsC4BHQW6D-T1Y';
let actx = null, lastChime = 0;
const AC = window.AudioContext || window.webkitAudioContext;
const unlockAudio = () => { try { if (!actx && AC) actx = new AC(); if (actx && actx.state === 'suspended') actx.resume(); } catch (e) {} };
['touchend', 'click'].forEach(ev => document.addEventListener(ev, unlockAudio, { passive: true }));
function chime() {
  if (S.sound === false || !actx || Date.now() - lastChime < 1500) return; lastChime = Date.now();
  try { const t0 = actx.currentTime + 0.01; [[784, 0], [1175, 0.11]].forEach(([f, d]) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t0 + d); g.gain.linearRampToValueAtTime(0.09, t0 + d + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.6); o.connect(g); g.connect(actx.destination); o.start(t0 + d); o.stop(t0 + d + 0.65); }); } catch (e) {}
}
function setBadge(n) { try { if (navigator.setAppBadge) { if (n > 0) navigator.setAppBadge(n); else navigator.clearAppBadge(); } const c = navigator.serviceWorker && navigator.serviceWorker.controller; if (c) c.postMessage({ badge: n > 0 ? n : 0 }); } catch (e) {} }
const pushOk = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const u8 = (s) => { const p = '='.repeat((4 - s.length % 4) % 4); const b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); };
async function pushEnable() {
  if (!pushOk()) throw new Error('unsupported');
  const perm = await Notification.requestPermission(); if (perm !== 'granted') throw new Error('denied');
  const reg = await navigator.serviceWorker.ready; let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(VAPID) });
  const j = sub.toJSON(); await LV.sb.from('push_subs').upsert({ user_id: LV.user.id, app: window.MG_APP ? 'magaam' : 'nakhlio', endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth }, { onConflict: 'endpoint' });
}
async function pushDisable() { try { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription(); if (sub) { await LV.sb.from('push_subs').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); } } catch (e) { console.warn(e); } }
function notifSheet() {
  const on = !!S.notifOn && pushOk() && Notification.permission === 'granted', snd = S.sound !== false;
  const hint = !pushOk() || !isStandalone() ? `<p class="note" style="margin:10px 0 0">${FXL('notif_install')}</p>` : pushOk() && Notification.permission === 'denied' ? `<p class="note" style="margin:10px 0 0">${FXL('notif_denied')}</p>` : '';
  const w = sheet(`<h3>${FXL('notif_t')}</h3><div class="plist" style="margin-top:6px">
    <label class="optrow"><i class="b-sky c-sky">${ic('siren')}</i><span class="grow">${FXL('notif_push')}<small>${FXL('notif_push_d')}</small></span><input type="checkbox" id="ntp" ${on ? 'checked' : ''}></label>
    <label class="optrow"><i class="b-palm c-palm">${ic('play')}</i><span class="grow">${FXL('notif_sound')}<small>${FXL('notif_sound_d')}</small></span><input type="checkbox" id="nts" ${snd ? 'checked' : ''}></label></div>${hint}
    <button class="btn green full" style="margin-top:14px" data-close>${t('understood')}</button>`);
  const p1 = w.querySelector('#ntp'), p2 = w.querySelector('#nts');
  p1.addEventListener('change', async () => { if (p1.checked) { try { await pushEnable(); S.notifOn = true; save(); if (LV && LV.user) LV.updateProfile({ notify_on: true }).catch(() => {}); toast(t('saved_ok')); } catch (e) { p1.checked = false; toast(String(e.message) === 'denied' ? FXL('notif_denied') : FXL('notif_install')); } }
    else { await pushDisable(); S.notifOn = false; save(); toast(t('saved_ok')); } });
  p2.addEventListener('change', () => { S.sound = p2.checked; save(); unlockAudio(); if (S.sound) { lastChime = 0; chime(); } if (LV && LV.user) LV.updateProfile({ notify_sound: S.sound }).catch(() => {}); });
}
/* passport photo: live camera only, inside the page (no gallery, no file picker) */
function qrShot() {
  return new Promise((done) => {
    const url = location.origin + location.pathname + '?go=passport';
    const w = sheet(`<h3>${small('camera')} ${FXL('vf_qr_t')}</h3><div id="vfqr" style="display:flex;justify-content:center;margin:6px 0 14px"></div><p style="line-height:1.6;font-size:14px">${FXL('vf_qr_d')}</p><button class="btn green full" data-close>${t('understood')}</button><button class="link" id="vfcam" style="display:block;margin:12px auto 0">${FXL('vf_qr_cam')}</button>`);
    try { new QRCode(w.querySelector('#vfqr'), { text: url, width: 200, height: 200, colorDark: '#0F5C4C', colorLight: '#ffffff' }); } catch (e) { w.querySelector('#vfqr').innerHTML = `<a href="${esc(url)}" dir="ltr">${esc(url)}</a>`; }
    w.querySelector('#vfcam').onclick = () => { w.remove(); cameraShot().then(done); };
    w.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => done(null)));
  });
}
function cameraShot() {
  return new Promise((done) => {
    const need = () => { sheet(`<h3>${small('camera')} ${FXL('vf_s2')}</h3><p style="line-height:1.55">${FXL('cam_need')}</p><button class="btn green full" data-close>${t('understood')}</button>`); done(null); };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return need();
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false }).then(stream => {
      const o = document.createElement('div'); o.className = 'camwrap';
      o.innerHTML = `<video playsinline autoplay muted></video><div class="camframe"></div><p class="camhint">${FXL('cam_hint')}</p>
        <div class="cambar"><button class="btn soft" data-c="x">${t('back')}</button><button class="camshot" data-c="shot" aria-label="${FXL('vf_s2')}"></button><span style="width:84px"></span></div>`;
      document.body.appendChild(o);
      const v = o.querySelector('video'); v.srcObject = stream;
      const close = (val) => { stream.getTracks().forEach(tr => tr.stop()); o.remove(); done(val); };
      o.querySelector('[data-c=x]').onclick = () => close(null);
      o.querySelector('[data-c=shot]').onclick = () => {
        const w0 = v.videoWidth, h0 = v.videoHeight; if (!w0 || !h0) return;
        const k = Math.min(1, 2000 / Math.max(w0, h0)); const c = document.createElement('canvas'); c.width = Math.round(w0 * k); c.height = Math.round(h0 * k);
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); close(c.toDataURL('image/jpeg', 0.9));
      };
    }).catch(e => { console.warn(e); need(); });
  });
}
async function verifySheet(mg, purpose, geoOk, fromQr) {
  if (!LV || !LV.user) return;
  const pr = LV.profile || {}; if (pr.verified) { toast(FXL('vf_done')); return; }
  const last = await LV.verifyMine().catch(() => null);
  if (last && last.status === 'pending') { sheet(`<h3>${small('check')} ${FXL('vf_t')}</h3><p style="line-height:1.55">${FXL('vf_pending')}</p><button class="btn green full" data-close>${t('understood')}</button>`); return; }
  if (!geoOk && !pr.is_admin && !pr.is_owner) return geoGate(() => verifySheet(mg, purpose, true, fromQr));
  const photo = mg ? (pr.mg_avatar || pr.photo_url) : pr.photo_url; let doc = null;
  const w = sheet(`<h3>${small('check')} ${FXL('vf_t')}</h3><p class="note" style="margin:0 0 12px;line-height:1.5"><b>${FXL('vf_adult')}</b> ${FXL('vf_d')}</p>${fromQr ? `<div class="banner green" style="font-size:13px;margin-bottom:10px">${ic('camera')}<div>${FXL('vf_qr_here')}</div></div>` : ''}
    ${last && last.status === 'rejected' ? `<div class="banner" style="font-size:13px;margin-bottom:10px">${ic('info')}<div>${FXL('vf_rejected')}${last.note ? ': ' + esc(last.note) : ''}</div></div>` : ''}
    <div class="vfstep ${photo ? 'ok' : ''}"><span class="vfn">${photo ? '✓' : '1'}</span><div class="grow"><b>${FXL('vf_s1')}</b><small>${FXL(photo ? 'vf_s1_ok' : 'vf_s1_no')}</small></div>${photo ? `<span class="av" style="background:url(${esc(photo)}) center/cover"></span>` : `<button class="btn sm soft" id="vfph">${small('camera')}${t('add')}</button>`}</div>
    <div class="vfstep" id="vfdocrow"><span class="vfn">2</span><div class="grow"><b>${FXL('vf_s2')}</b><small>${FXL('vf_s2_d')}</small></div><button class="btn sm soft" id="vfdoc">${small('camera')}${t('add')}</button></div>
    <p class="note" style="font-size:12px;margin:10px 0 0;line-height:1.45">${small('lock')} ${FXL('vf_privacy')}</p><p class="ferr" id="vferr" hidden></p>
    <button class="btn green full" id="vfgo" style="margin-top:12px">${FXL('vf_send')}</button>`);
  if (fromQr) document.body.appendChild(w);
  const pick = (cb, cam) => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; if (cam) inp.setAttribute('capture', 'environment'); inp.onchange = async () => { const f = inp.files[0]; if (f) cb(await resizeImg(f, 2000, 0.9)); }; inp.click(); };
  const ph = w.querySelector('#vfph'); if (ph) ph.onclick = () => pick(async d => { try { const url = await LV.upload(d, 'avatar'); const np = await LV.updateProfile(mg ? { mg_avatar: url } : { photo_url: url }); S.me = meFrom(np); save(); w.remove(); verifySheet(mg); } catch (e) { toast(FXL('send_fail')); } });
  w.querySelector('#vfdoc').onclick = () => (isPhone() || fromQr ? cameraShot() : qrShot()).then(d => { if (!d) return; doc = d; const row = w.querySelector('#vfdocrow'); row.classList.add('ok'); row.querySelector('.vfn').textContent = '✓'; row.querySelector('#vfdoc').outerHTML = `<span class="av" style="background:url(${d}) center/cover;border-radius:8px"></span>`; });
  w.querySelector('#vfgo').onclick = async (ev) => { const er = w.querySelector('#vferr'); const show = (k) => { er.hidden = false; er.textContent = FXL(k); };
    if (!photo) { w.querySelector('.vfstep').classList.add('bad'); return show('vf_need_photo'); } if (!doc) { w.querySelector('#vfdocrow').classList.add('bad'); return show('vf_need_doc'); }
    const b = ev.currentTarget; b.disabled = true; b.textContent = '…';
    try { const blob = await (await fetch(doc)).blob(); await LV.verifySubmit(blob, mg ? 'magaam' : 'nakhlio', purpose || null); w.remove(); sheet(`<h3>${small('check')} ${FXL('vf_t')}</h3><p style="line-height:1.55">${FXL('vf_sent')}</p><button class="btn green full" data-close>${t('understood')}</button>`); }
    catch (e) { console.warn(e); b.disabled = false; b.textContent = FXL('vf_send'); if (/not_medina/.test(String(e && (e.message || e)))) { w.remove(); geoSorry(); return; } show('send_fail'); } };
}
/* posting needs the person to be in Medina: the server checks the IP address, and the phone's location when a Saudi IP points elsewhere */
function geoSorry(extra) { sheet(`<h3>${small('pin')} ${XL('geo_t')}</h3><p style="line-height:1.55">${XL('geo_no')}${extra ? `<br><small class="note">${esc(extra)}</small>` : ''}</p><button class="btn green full" data-close>${t('understood')}</button>`); }
async function geoGate(then) {
  const w = sheet(`<div id="geob"><h3>${small('pin')} ${XL('geo_t')}</h3><p class="note">${XL('geo_checking')}</p></div>`); const box = w.querySelector('#geob');
  let r = null; try { r = await LV.geoCheck(); } catch (e) { console.warn(e); }
  if (!document.body.contains(w)) return;
  if (r && r.ok) { w.remove(); return then(); }
  if (!r) { box.innerHTML = `<h3>${small('pin')} ${XL('geo_t')}</h3><p style="line-height:1.55">${FXL('send_fail')}</p><button class="btn green full" data-close>${t('understood')}</button>`; return; }
  const where = [r.city, r.region].filter(Boolean).join(', ');
  if (r.canGps && navigator.geolocation) {
    box.innerHTML = `<h3>${small('pin')} ${XL('geo_t')}</h3><p style="line-height:1.55">${XL('geo_gps_q').replace('{c}', esc(where || 'Saudi Arabia'))}</p><p class="ferr" id="geoerr" hidden></p><button class="btn green full" id="geogps">${small('pin')}${XL('geo_gps_btn')}</button><button class="btn soft full" style="margin-top:8px" data-close>${t('later')}</button>`;
    box.querySelector('#geogps').onclick = (ev) => { const b = ev.currentTarget; b.disabled = true; b.textContent = '…';
      navigator.geolocation.getCurrentPosition(async (pos) => { let r2 = null; try { r2 = await LV.geoCheck({ lat: pos.coords.latitude, lng: pos.coords.longitude }); } catch (e) {}
        if (r2 && r2.ok) { w.remove(); then(); } else { w.remove(); geoSorry(); } },
        () => { b.disabled = false; b.textContent = XL('geo_gps_btn'); const er = box.querySelector('#geoerr'); er.hidden = false; er.textContent = XL('geo_gps_denied'); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }); };
    return; }
  w.remove(); geoSorry(where ? XL('geo_seen') + ' ' + where : '');
}
function openDeep(url) {
  let u; try { u = new URL(url, location.href); } catch (e) { return; }
  const g = u.searchParams.get('go'), ch = u.searchParams.get('chat'), uu = u.searchParams.get('u');
  if (u.searchParams.get('adm') && canAdmin() && !isAdmin()) { S.adminMode = true; save(); dropData('mg:'); window.__admWait = 0; }
  if (ch && uu) { stack = [{ v: 'mgchats' }, { v: 'mgchat', id: ch, u: uu }]; return render(true); }
  const sh = u.searchParams.get('shop'); if (sh && /^[0-9a-f-]{36}$/i.test(sh)) { stack = [{ v: 'mg' }, { v: 'mgshop', id: sh }]; return render(true); }
  if (uu && !ch && window.LIVE && LIVE.byHandle) { LIVE.byHandle(uu).then(p => { if (p) { stack = [{ v: 'mg' }, { v: p.shop_on ? 'mgshop' : 'mgp', id: p.id }]; render(true); } }).catch(() => {}); return; }
  if (g === 'friends') { stack = [{ v: 'mgfriends' }]; return render(true); }
  if ((g === 'operator' || g === 'reports' || g === 'verify') && canAdmin()) { S.adminMode = true; save(); stack = [{ v: 'profile' }, { v: 'operator', k: g === 'operator' ? 'chats' : g }]; return render(true); }
  if (g === 'passport' && LV && !LV.ready && !(openDeep.w > 40)) { openDeep.w = (openDeep.w || 0) + 1; return setTimeout(() => openDeep(url), 300); }
  if (g === 'passport') { if (LV && LV.user && LV.profile) { stack = [{ v: 'profile' }]; render(true); setTimeout(() => verifySheet(false, null, false, true), 300); } else { S.vfAfter = 1; save(); setTimeout(() => boot(), 50); } return; }
  if (g === 'chats') { stack = [{ v: 'chats' }]; return render(true); }
  if (g === 'mg') { stack = [{ v: 'mg' }]; return render(true); }
}
let unlocked = false;
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function faceidEnable() {
  if (!window.PublicKeyCredential) throw new Error('nope');
  const cred = await navigator.credentials.create({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rp: { name: 'Nakhlio', id: location.hostname }, user: { id: crypto.getRandomValues(new Uint8Array(16)), name: (S.me && S.me.email) || 'user', displayName: (S.me && S.me.name) || 'Nakhlio' }, pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' }, timeout: 60000 } });
  S.faceidCred = b64u(cred.rawId); unlocked = true; save();
}
async function faceidCheck() { await navigator.credentials.get({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rpId: location.hostname, allowCredentials: [{ type: 'public-key', id: unb64u(S.faceidCred) }], userVerification: 'required', timeout: 60000 } }); unlocked = true; }
function gateLock() {
  root.innerHTML = `<div class="gate light" style="text-align:center;justify-content:center"><div style="width:84px;margin:0 auto 16px">${logo()}</div><h1>${FXL('lock_t')}</h1><p class="lead">${esc(S.me ? S.me.name : '')}</p>
    <button class="btn primary full" id="unl" style="margin-top:20px">${ic('shield')}${FXL('unlock')}</button><button class="link" id="usecode" style="margin-top:16px">${FXL('use_code')}</button></div>`;
  const go_ = () => faceidCheck().then(() => boot()).catch(() => toast(FXL('faceid_fail')));
  root.querySelector('#unl').onclick = go_; setTimeout(go_, 300);
  root.querySelector('#usecode').onclick = async () => { if (LV) await LV.signOut(); delete S.me; delete S.faceidCred; save(); unlocked = true; boot(); };
}
let lreg = { step: 1, email: '', errs: {} };
const A79 = { tin: X3('Вход', 'Sign in', 'دخول'), tup: X3('Регистрация', 'Sign up', 'تسجيل'),
  t_in: X3('Вход в Nakhlio', 'Sign in to Nakhlio', 'الدخول إلى نخليو'), d_in: X3('Введите почту и пароль, которые указали при регистрации.', 'Enter the e-mail and password you used when you signed up.', 'أدخل البريد وكلمة المرور اللذين استخدمتهما عند التسجيل.'),
  t_up: X3('Регистрация', 'Create an account', 'إنشاء حساب'), d_up: X3('Укажите почту и придумайте пароль. На почту придёт код — так мы убедимся, что почта ваша.', 'Enter your e-mail and create a password. We will send a code to your e-mail to make sure it is yours.', 'أدخل بريدك وأنشئ كلمة مرور. سنرسل رمزًا إلى بريدك للتأكد من أنه لك.'),
  b_in: X3('Войти', 'Sign in', 'دخول'), b_up: X3('Зарегистрироваться', 'Sign up', 'تسجيل'),
  forgot: X3('Забыли пароль? Войти по коду из почты', 'Forgot the password? Sign in with an e-mail code', 'نسيت كلمة المرور؟ ادخل برمز من البريد'),
  no_acc: X3('Ещё нет аккаунта?', 'No account yet?', 'ليس لديك حساب؟'), has_acc: X3('Уже есть аккаунт?', 'Already have an account?', 'لديك حساب بالفعل؟'),
  bad: X3('Неверная почта или пароль. Нет аккаунта — нажмите «Регистрация». Забыли пароль — войдите по коду из почты.', 'Wrong e-mail or password. No account yet? Tap “Sign up”. Forgot the password? Sign in with an e-mail code.', 'بريد أو كلمة مرور غير صحيحة. ليس لديك حساب؟ اضغط «تسجيل». نسيت كلمة المرور؟ ادخل برمز من البريد.') };
const okMail = (m) => /^[^@ ]+@[^@ ]+[.][^@ .]{2,}$/.test(m);
const pwFields = (err) => `<div class="field"><label for="pwn">${FXL('pw_new_l')} *</label><input id="pwn" type="password" autocomplete="new-password" dir="ltr" minlength="8">${err('pw')}</div>
    <div class="field"><label for="pwr">${FXL('pw_rep_l')} *</label><input id="pwr" type="password" autocomplete="new-password" dir="ltr" minlength="8"><small class="hint">${FXL('pw_hint_new')}</small>${err('pw2')}</div>`;
const pwCheck = (scope, errs) => { const a = (scope.querySelector('#pwn') || {}).value || '', b = (scope.querySelector('#pwr') || {}).value || ''; if (a.length < 8) errs.pw = FXL('pw_short'); else if (a !== b) errs.pw2 = FXL('pw_mismatch'); return a; };
function pwSheet() {
  const errs = {}; const err = (k) => errs[k] ? `<div class="ferr">${esc(errs[k])}</div>` : '';
  const w = sheet(`<h3>${FXL('pw_set_t')}</h3><p class="note" style="margin:0 0 10px">${FXL('pw_set_d')}</p><div id="pwbox">${pwFields(err)}</div><button class="btn primary full" id="pwgo">${FXL('pw_save')}</button>`);
  w.querySelector('#pwgo').onclick = async (e) => { for (const k in errs) delete errs[k]; const box = w.querySelector('#pwbox'); const pw = pwCheck(box, errs);
    if (Object.keys(errs).length) { box.innerHTML = pwFields(err); return; }
    e.target.disabled = true; try { await LV.setPassword(pw); w.remove(); toast(FXL('pw_saved')); } catch (x) { console.warn(x); e.target.disabled = false; toast(/reauth|nonce|recent/i.test(String(x && (x.code || x.message))) ? FXL('pw_relogin') : FXL('send_fail')); } };
}
function gateRegLive() {
  setDoc();
  if (LV.user && !LV.profile && lreg.step < 3) { lreg.step = 3; lreg.email = LV.email(); }
  const st = lreg.step;
  const prog = st === 'pw' ? '' : `<div class="rprog"><span>${t('step')} ${nf(st)} ${t('of')} ${nf(3)}</span><div class="progress"><i style="width:${st / 3 * 100}%"></i></div></div>`;
  const err = (k) => lreg.errs[k] ? `<div class="ferr">${esc(lreg.errs[k])}</div>` : '';
  let body = '';
  const MODE = lreg.mode || (S.hadAcc ? 'in' : 'up');
  if (st === 1) body = `<div class="seg authseg"><button type="button" class="${MODE === 'in' ? 'on' : ''}" data-lr="m_in">${L(A79.tin)}</button><button type="button" class="${MODE === 'up' ? 'on' : ''}" data-lr="m_up">${L(A79.tup)}</button></div><h1>${L(MODE === 'in' ? A79.t_in : A79.t_up)}</h1><p class="lead">${L(MODE === 'in' ? A79.d_in : A79.d_up)}</p>
    <div class="field"><label for="lemail">${t('email_l')} *</label><input id="lemail" type="email" inputmode="email" autocomplete="email" dir="ltr" value="${esc(lreg.email)}" placeholder="name@mail.com">${err('email')}</div>
    ${MODE === 'in' ? `<div class="field"><label for="lpw">${FXL('pw_l')} *</label><input id="lpw" type="password" autocomplete="current-password" dir="ltr">${err('lpw')}</div>` : pwFields(err)}
    <div class="field"${MODE === 'in' ? ' hidden' : ''}><label for="llang">${FXL('lang_l')} *</label><select id="llang">${LANGS.map(l => `<option value="${l.code}" ${l.code === lang ? 'selected' : ''}>${l.name}</option>`).join('')}</select><small class="hint">${FXL('lang_hint')}</small></div>
    ${MODE === 'in' ? `<button class="btn primary full" style="margin-top:18px" data-lr="pwlogin">${L(A79.b_in)}</button><button class="link authalt" data-lr="send">${L(A79.forgot)}</button><p class="authsw">${L(A79.no_acc)} <button class="link" data-lr="m_up">${L(A79.tup)}</button></p>` : `<button class="btn primary full" style="margin-top:18px" data-lr="signup">${L(A79.b_up)}</button><p class="authsw">${L(A79.has_acc)} <button class="link" data-lr="m_in">${L(A79.tin)}</button></p>`}`;
  else if (st === 'pw') body = `<h1>${FXL('pw_set_t')}</h1><p class="lead">${FXL('pw_set_d')}</p>${pwFields(err)}
    <button class="btn primary full" style="margin-top:18px" data-lr="pwsave">${FXL('pw_save')}</button>
    <button class="link" style="margin-top:14px;display:block;width:100%" data-lr="pwskip">${t('later')}</button>`;
  else if (st === 2) body = `<h1>${t('code_title')}</h1><p class="lead">${FXL('code_sent')} <b dir="ltr">${esc(lreg.email)}</b></p>
    <div class="field"><label for="lcode">${t('code_l').replace('SMS', 'E-mail')} *</label><input id="lcode" class="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="• • • • • •">${err('code')}</div>
    <button class="btn primary full" style="margin-top:18px" data-lr="verify">${t('next')}</button>
    <div style="display:flex;justify-content:space-between;margin-top:14px"><button class="link" data-lr="back">${FXL('change_email')}</button><button class="link" data-lr="send2">${t('resend')}</button></div>
    <p class="note" style="margin-top:14px">${FXL('spam_hint')}</p>`;
  else {
    const ph = (lreg.photos || [])[0];
    const yNow = new Date().getFullYear(); const years = []; for (let y = yNow - 18; y >= 1920; y--) years.push(y);
    body = `<h1>${t('reg_title')}</h1><p class="lead">${t('reg_sub')}</p><div id="pform">
    <div class="field"><label>${FXL('avatar_l')} <span class="opt-l">${t('optional')}</span></label>
      <div class="pgrid">${ph ? `<div class="pslot" style="background-image:url(${ph})"><button type="button" class="prm" data-rm="0" aria-label="${t('remove')}">${ic('x')}</button></div>` : `<label class="pslot empty">${ic('camera')}<span>${t('add')}</span><input type="file" accept="image/*" data-pi="0" hidden></label>`}</div>
      <small class="hint">${FXL('avatar_hint')}</small></div>
    <div class="field"><label for="rname">${FXL('full_name_l')} *</label><input id="rname" maxlength="60" value="${esc(lreg.name || '')}" autocomplete="name">${err('name')}</div>
    <div class="field"><label for="rlogin">${FXL('login_l')} *</label><input id="rlogin" maxlength="24" dir="ltr" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ahmed.k" value="${esc(lreg.login || '')}"><small class="hint">${FXL('login_hint')}</small>${err('login')}</div>
    <div class="field"><label>${t('gender_l')} *</label><div class="seg gsel"><button type="button" class="${lreg.gender === 'm' ? 'on' : ''}" data-g="m">${t('male')}</button><button type="button" class="${lreg.gender === 'f' ? 'on' : ''}" data-g="f">${t('female')}</button></div><small class="hint">${FXL('gender_lock')}</small>${err('gender')}</div>
    <div class="field"><label for="rbyear">${FXL('byear_l')} *</label><select id="rbyear"><option value="">—</option>${years.map(y => `<option value="${y}" ${String(lreg.byear) === String(y) ? 'selected' : ''}>${y}</option>`).join('')}</select><small class="hint">${FXL('byear_hint')}</small>${err('byear')}</div>
    ${lreg.pw ? '' : pwFields(err)}
    </div>
    <button class="btn primary full" style="margin-top:20px" data-lr="finish">${t('finish')}</button>`;
  }
  root.innerHTML = `<div class="gate light reg"><div style="display:flex;align-items:center;justify-content:space-between"><div class="brand" style="color:var(--palm)">${logo()}Nakhlio</div><button class="link" data-lr="cancel">${t('later')}</button></div>${prog}${body}</div>`;
  const scope = root.querySelector('.reg');
  const regGrab = () => { const v = (id) => ((scope.querySelector('#' + id) || {}).value || '').trim(); lreg.name = v('rname'); lreg.login = v('rlogin').toLowerCase().replace(/^@/, ''); lreg.byear = v('rbyear'); };
  if (st === 3) {
    lreg._rerender = () => gateRegLive();
    scope.querySelectorAll('.gsel button').forEach(b => b.addEventListener('click', () => { lreg.gender = b.dataset.g; scope.querySelectorAll('.gsel button').forEach(x => x.classList.toggle('on', x === b)); }));
    const pi = scope.querySelector('input[data-pi]'); if (pi) pi.addEventListener('change', async () => { const f = pi.files[0]; if (!f) return; const u = await resizeImg(f); if (!u) return; regGrab(); lreg.photos = [u]; gateRegLive(); });
    const rm = scope.querySelector('[data-rm]'); if (rm) rm.addEventListener('click', () => { regGrab(); lreg.photos = []; gateRegLive(); });
  }
  const f = scope.querySelector('#lemail, #lcode, #rname, #pwn'); if (f) setTimeout(() => f.focus(), 50);
  const busy = (b, on) => { b.disabled = on; b.style.opacity = on ? .6 : 1; };
  scope.querySelectorAll('[data-lr]').forEach(b => b.addEventListener('click', async () => {
    const a = b.dataset.lr; lreg.errs = {};
    if (a === 'cancel') { lreg = { step: 1, email: '', errs: {} }; return render(true); }
    if (a === 'back') { lreg.step = 1; return gateRegLive(); }
    if (a === 'm_in' || a === 'm_up') { const em = scope.querySelector('#lemail'); if (em) lreg.email = em.value.trim().toLowerCase(); lreg.mode = a === 'm_in' ? 'in' : 'up'; return gateRegLive(); }
    if (a === 'signup') {
      lreg.email = scope.querySelector('#lemail').value.trim().toLowerCase(); const nl = scope.querySelector('#llang').value; if (nl !== lang) { lang = nl; S.lang = nl; save(); }
      if (!okMail(lreg.email)) lreg.errs.email = t('err_email');
      const pw = pwCheck(scope, lreg.errs); if (Object.keys(lreg.errs).length) return gateRegLive();
      busy(b, true);
      try { await LV.sendCode(lreg.email, lang); lreg.pw = pw; lreg.step = 2; toast(FXL('code_sent') + ' ' + lreg.email); } catch (e) { toast(FXL('send_fail')); console.warn(e); }
      busy(b, false); return TR_LANGS.includes(lang) && !(window.TR && window.TR[lang]) ? boot() : gateRegLive();
    }
    if (a === 'pwlogin') {
      lreg.email = scope.querySelector('#lemail').value.trim().toLowerCase(); const nl = scope.querySelector('#llang').value; if (nl !== lang) { lang = nl; S.lang = nl; save(); }
      const pw = scope.querySelector('#lpw').value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lreg.email)) { lreg.errs.email = t('err_email'); return gateRegLive(); }
      if (!pw) { lreg.errs.lpw = FXL('pw_bad'); return gateRegLive(); }
      busy(b, true);
      try { const pr = await LV.signInPw(lreg.email, pw); if (pr) { applyLive(pr); lreg = { step: 1, email: '', errs: {} }; toast(t('saved_ok')); return boot(); } lreg.step = 3; }
      catch (e) { lreg.errs.lpw = L(A79.bad); console.warn(e); }
      busy(b, false); return gateRegLive();
    }
    if (a === 'pwsave') { const pw = pwCheck(scope, lreg.errs); if (Object.keys(lreg.errs).length) return gateRegLive();
      busy(b, true); try { await LV.setPassword(pw); toast(FXL('pw_saved')); } catch (e) { console.warn(e); toast(FXL('send_fail')); busy(b, false); return; }
      lreg = { step: 1, email: '', errs: {} }; return boot(); }
    if (a === 'pwskip') { lreg = { step: 1, email: '', errs: {} }; return boot(); }
    if (a === 'send' || a === 'send2') {
      if (a === 'send') { lreg.email = scope.querySelector('#lemail').value.trim().toLowerCase(); const nl = scope.querySelector('#llang').value; if (nl !== lang) { lang = nl; S.lang = nl; save(); } }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lreg.email)) { lreg.errs.email = t('err_email'); return gateRegLive(); }
      busy(b, true);
      try { await LV.sendCode(lreg.email, lang); lreg.step = 2; toast(FXL('code_sent') + ' ' + lreg.email); } catch (e) { toast(FXL('send_fail')); console.warn(e); }
      busy(b, false); return TR_LANGS.includes(lang) && !(window.TR && window.TR[lang]) ? boot() : gateRegLive();
    }
    if (a === 'verify') {
      const c = scope.querySelector('#lcode').value.replace(/\D/g, '');
      if (c.length < 6) { lreg.errs.code = t('err_code').split('.')[0]; return gateRegLive(); }
      busy(b, true);
      try { const pr = await LV.verifyCode(lreg.email, c); if (pr) { applyLive(pr); toast(t('saved_ok')); if (!LV.hasPw()) { if (lreg.pw) { await LV.setPassword(lreg.pw).catch(e => console.warn(e)); } else { lreg.step = 'pw'; lreg.errs = {}; return gateRegLive(); } } lreg = { step: 1, email: '', errs: {} }; return boot(); } lreg.step = 3; }
      catch (e) { lreg.errs.code = FXL('code_bad'); console.warn(e); }
      busy(b, false); return gateRegLive();
    }
    if (a === 'finish') {
      regGrab(); lreg.email = LV.email();
      if (!lreg.name || lreg.name.length < 2) lreg.errs.name = FXL('name_err');
      if (!/^[a-z][a-z0-9_.]{2,23}$/.test(lreg.login || '')) lreg.errs.login = FXL('login_bad');
      if (!lreg.gender) lreg.errs.gender = FXL('gender_err');
      if (!lreg.byear) lreg.errs.byear = FXL('byear_err');
      const newPw = lreg.pw || pwCheck(scope, lreg.errs);
      if (Object.keys(lreg.errs).length) return gateRegLive();
      busy(b, true);
      try {
        const taken = LV.handleFree ? !(await LV.handleFree(lreg.login).catch(() => true)) : await LV.byHandle(lreg.login).catch(() => null); if (taken) { lreg.errs.login = FXL('login_taken'); return gateRegLive(); }
        let photo_url = null; if (lreg.photos && lreg.photos[0]) photo_url = lreg.photos[0].startsWith('data:') ? await LV.upload(lreg.photos[0], 'avatar') : lreg.photos[0];
        let pr;
        try { pr = await LV.createProfile({ name: lreg.name, gender: lreg.gender, ui_lang: lang, photo_url, mg_on: true, mg_name: lreg.name, mg_avatar: photo_url, mg_handle: lreg.login }); }
        catch (e) { if (/handle|duplicate|23505/i.test((e && (e.message || e.code)) || '')) { lreg.errs.login = FXL('login_taken'); return gateRegLive(); } throw e; }
        await LV.setBirthYear(+lreg.byear).catch(e => console.warn(e));
        await LV.setPassword(newPw).catch(e => console.warn(e));
        applyLive(pr); lreg = { step: 1, email: '', errs: {} }; toast(t('saved_ok')); return boot();
      } catch (e) { toast(FXL('send_fail')); console.warn(e); busy(b, false); }
    }
  }));
}

function liveTx(o) { const c = liveTx.c || (liveTx.c = {}); if (!o.lang || o.lang === lang || !window.LIVE) return o.t; const k = o.lang + '|' + lang + '|' + o.t; if (c[k]) return c[k];
  if (!c[k + '#']) { c[k + '#'] = 1; window.LIVE.translate(o.t, o.lang, lang).then(r => { if (r) { c[k] = r; if (!document.querySelector('.sheet-wrap') && !(document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName))) render(); } }); } return o.t; }
const lt = (body, lg) => ({ __live: 1, t: body || '', lang: lg || '' });
const ym = (d) => (d || '').slice(0, 7);
const meU = () => LV && LV.user && LV.user.id;
const nm = (uid) => (uid === meU() ? '@me' : pname(uid));
function cmMap(rows, hc, mine) { const byT = {}; rows.forEach(c => (byT[c.target] = byT[c.target] || []).push({ who: c.as_admin ? '@nk' : nm(c.author), uid: c.author, cid: c.id, helped: hc ? hc['cm:' + c.id] || 0 : undefined, mineH: !!(mine && mine['cm:' + c.id]), date: ym(c.created_at), text: lt(c.body, c.lang), to: c.to_name || undefined })); return byT; }
function liveCommunity() {
  if (!LV) return;
  want('c:forum', async () => {
    const [posts, cms, hl] = await Promise.all([LV.forum(), LV.comments('forum:'), LV.helpful()]);
    const hc = {}, mine = {}; hl.forEach(h => { hc[h.target] = (hc[h.target] || 0) + 1; if (h.user_id === meU()) mine[h.target] = 1; });
    const byT = cmMap(cms, hc, mine);
    Object.keys(POSTS).forEach(k => { POSTS[k] = []; }); TOPICS.forEach(k => { POSTS[k] = []; }); FAMILY.length = 0;
    posts.forEach(x => { const o = { id: x.id, q: x.kind === 'q', who: nm(x.author), uid: x.author, date: ym(x.created_at), text: lt(x.body, x.lang), helped: hc['forum:' + x.id] || 0, mineH: !!mine['forum:' + x.id], a: byT['forum:' + x.id] || [], hidden: x.hidden };
      if (x.topic === 'family') FAMILY.push(o); else (POSTS[x.topic] = POSTS[x.topic] || []).push(o); });
    return true; });
  want('c:items', async () => {
    const [rows, cms] = await Promise.all([LV.items(), LV.comments('item:')]); const byT = cmMap(cms);
    ADS.length = 0; PARCELS.length = 0; LST.housing.length = 0; LST.transport.length = 0; LST.services.length = 0; LST.ads.length = 0;
    rows.forEach(r => { const pr = LV.cached(r.author) || {}; const mine = r.author === meU();
      const seller = { name: mine && !(r.details || {}).sample ? '@me' : (pr.name || '…'), uid: r.author, langs: pr.ui_lang ? langName(pr.ui_lang) : '', since: (pr.created_at || '').slice(0, 4), rating: null, dist: r.dist || pr.dist || 'central' };
      const comments = byT['item:' + r.id] || [];
      if (r.section && LST[r.section]) { LST[r.section].push(lstFromRow(r, seller, comments, mine)); return; }
      if (r.kind === 'ad') ADS.push({ id: r.id, live: 1, cat: r.cat, photos: r.photos && r.photos.length ? r.photos : null, seller, title: lt(r.title, r.lang), price: r.price || '—', desc: r.descr ? lt(r.descr, r.lang) : '', comments, mine, hidden: r.hidden });
      else PARCELS.push({ id: r.id, live: 1, kind: r.cat, from: r.route_from, to: r.route_to, date: r.pdate || r.created_at, kg: +r.kg || 0, desc: r.descr ? lt(r.descr, r.lang) : '', seller, comments, mine }); });
    return true; });
}
function liveSpace(space) {
  if (!LV || !S.me) return;
  want('c:sp:' + space, async () => {
    const [msgs, evs, cms] = await Promise.all([LV.roomMsgs(space), LV.events(), LV.comments('event:')]); const byT = cmMap(cms);
    (space === 'men' ? MEN_ROOMS : WOMEN_ROOMS).forEach(r => { r.msgs = msgs.filter(m => m.room === space + ':' + r.id).map(m => ({ who: m.as_admin ? '@nk' : nm(m.author), uid: m.author, mid: m.id, text: lt(m.body, m.lang), to: m.to_name || undefined })); r.n = new Set(r.msgs.map(m => m.uid)).size; });
    const arr = space === 'men' ? MEN_EVENTS : WOMEN_EVENTS; arr.length = 0;
    evs.filter(e => e.space === space).forEach(e => arr.push({ id: e.id, live: 1, title: lt(e.title, e.lang), when: e.when_text, where: e.place, org: nm(e.author), need: e.need || 10, going: (e.event_going || []).filter(g => g.user_id !== meU()).length, mineG: (e.event_going || []).some(g => g.user_id === meU()), comments: byT['event:' + e.id] || [] }));
    return true; });
}
function eventSheet(space) {
  const w = sheet(`<h3>${t('create_event')}</h3>
    <div class="field"><label for="ev1">${t('title_f')}</label><input id="ev1"></div>
    <div class="field"><label for="ev2">${t('date')}</label><input id="ev2" placeholder="${lang === 'ru' ? 'Суббота, 20:00' : 'Saturday, 8 pm'}"></div>
    <div class="field"><label for="ev3">${t('location')}</label><input id="ev3" placeholder="Al Aziziyah"></div>
    <div class="field"><label for="ev4">${t('members')}</label><input id="ev4" inputmode="numeric" value="10"></div>
    <button class="btn green full" style="margin-top:14px" id="evgo">${t('publish')}</button>`);
  w.querySelector('#evgo').addEventListener('click', () => { const ti = w.querySelector('#ev1').value.trim(); if (!ti) { fieldBad(w, w.querySelector('#ev1'), XL('err_title')); return; }
    LV.addEvent({ space, title: ti, when_text: w.querySelector('#ev2').value.trim(), place: w.querySelector('#ev3').value.trim(), need: Math.max(2, parseInt(w.querySelector('#ev4').value, 10) || 10), lang }).then(() => { w.remove(); toast(t('published')); dropData('c:sp:'); render(); }).catch(e => toast(FXL('send_fail'))); });
}
const OWNER_H = '81d40b4d82d36fea86c23f3b610f9626bb16e35459c65aa15ce8ea88377b5c13';
async function ownerCheck(phone) { try { const d = String(phone).replace(/\D/g, '').slice(-9); const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(d)); return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join('') === OWNER_H; } catch (e) { return false; } }
const canAdmin = () => !!(S.me && S.me.admin);
const isAdmin = () => canAdmin() && !!S.adminMode;
const isOwner = () => !!(LV && S.me && S.me.owner && S.adminMode);
const watching = (sp) => isOwner() && S.me.gender !== (sp === 'men' ? 'm' : 'f');
function testNotice(k) {
  S.testAck = S.testAck || {}; if (S.testAck[k] || document.querySelector('.tmodal')) return;
  const host = document.querySelector('.app') || document.body; const w = document.createElement('div'); w.className = 'tmodal';
  w.innerHTML = `<div class="tbox" role="dialog" aria-modal="true"><i>${ic('info')}</i><h3>${FXL('test_t')}</h3><p>${FXL('test_d')}</p><button class="btn primary full">${t('understood')}</button></div>`;
  w.querySelector('button').onclick = () => { S.testAck[k] = true; save(); w.remove(); };
  host.appendChild(w);
}
function gateReg() {
  if (LV) return gateRegLive();
  setDoc();
  const st = reg.step;
  const prog = `<div class="rprog"><span>${t('step')} ${nf(st)} ${t('of')} ${nf(3)}</span><div class="progress"><i style="width:${st / 3 * 100}%"></i></div></div>`;
  let body = '';
  if (st === 1) body = `<h1>${t('reg_title')}</h1><p class="lead">${t('reg_sub')}</p>
    <div class="field"><label for="rphone">${t('phone_l')} *</label><div class="phone-row"><select id="rcode" aria-label="code">${CODES.map(([c, n]) => `<option value="${c}" ${c === reg.code ? 'selected' : ''}>${c} ${n}</option>`).join('')}</select><input id="rphone" type="tel" inputmode="numeric" autocomplete="tel-national" value="${esc(reg.phone)}" placeholder="${t('phone_ph')}"></div>${fieldErr('phone')}</div>
    <button class="btn primary full" style="margin-top:18px" data-reg="code">${t('get_code')}</button>`;
  else if (st === 2) body = `<h1>${t('code_title')}</h1><p class="lead">${t('code_sub')} <b dir="ltr">${esc(reg.code + ' ' + reg.phone)}</b></p>
    <div class="banner" style="margin-top:12px">${ic('info')}<div>${t('demo_code')}</div></div>
    <div class="field"><label for="rcodein">${t('code_l')} *</label><input id="rcodein" class="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="• • • •">${fieldErr('code')}</div>
    <button class="btn primary full" style="margin-top:18px" data-reg="verify">${t('next')}</button>
    <div style="display:flex;justify-content:space-between;margin-top:14px"><button class="link" data-reg="back1">${t('change_num')}</button><button class="link" data-reg="resend">${t('resend')}</button></div>`;
  else body = `<h1>${t('reg_title')}</h1><p class="lead">${t('reg_sub')}</p><div id="pform">${profileForm(reg)}</div>
    <button class="btn primary full" style="margin-top:20px" data-reg="finish">${t('finish')}</button>`;
  root.innerHTML = `<div class="gate light reg"><div style="display:flex;align-items:center;justify-content:space-between"><div class="brand" style="color:var(--palm)">${logo()}Nakhlio</div><button class="link" data-reg="cancel">${t('later')}</button></div>${prog}${body}</div>`;
  const scope = root.querySelector('.reg');
  if (st === 3) { reg._rerender = () => gateReg(); bindProfileForm(scope, reg); }
  const f = scope.querySelector('#rphone, #rcodein, #rname'); if (f && st < 3) setTimeout(() => f.focus(), 50);
  scope.querySelectorAll('[data-reg]').forEach(b => b.addEventListener('click', () => {
    const a = b.dataset.reg; reg.errs = {};
    if (a === 'code') { reg.code = scope.querySelector('#rcode').value; reg.phone = scope.querySelector('#rphone').value.replace(/\D/g, ''); if (reg.phone.length < 9 || reg.phone.length > 10) reg.errs.phone = 'err_phone'; else { reg.step = 2; toast(t('demo_code')); } }
    if (a === 'verify') { const c = scope.querySelector('#rcodein').value.trim(); if (c !== '1234') reg.errs.code = 'err_code'; else { const ph = reg.code + ' ' + reg.phone; return ownerCheck(reg.phone).then(isOwner => { if (isOwner) { S.me = Object.assign({ name: 'Rashid Kurabegov', gender: 'm', photos: ['img/rashid.jpg'], about: 'Используй пять вещей до прихода других пяти', job: '', dist: '', langs: 'RU · AR · EN', since: '2026', email: '' }, S.me || {}, { phone: ph, admin: true }); S.pledge = S.pledge || {}; save(); reg = { step: 1, code: '+966', phone: '', errs: {} }; toast(t('saved_ok')); return render(true); } reg.step = 3; gateReg(); }); } }
    if (a === 'cancel') { reg = { step: 1, code: '+966', phone: '', errs: {} }; return render(true); }
    if (a === 'back1') reg.step = 1;
    if (a === 'resend') toast(t('demo_code'));
    if (a === 'finish') { collect(scope, reg); reg.errs = validate(reg); if (!Object.keys(reg.errs).length) {
      S.me = { name: reg.name, email: reg.email, phone: reg.code + ' ' + reg.phone, gender: reg.gender, photos: reg.photos || [], about: reg.about, job: reg.job, dist: reg.dist || '', langs: (LANGS.find(l => l.code === lang) || {}).latin, since: new Date().getFullYear() + '' };
      save(); reg = { step: 1, code: '+966', phone: '', errs: {} }; toast(t('saved_ok')); return render(true); } }
    gateReg();
  }));
}
/* person data for any name */
function person(n) {
  if (window.LIVE && n !== '@me' && LV.byName(n)) { const pr = LV.byName(n); return { name: n, display: n, uid: pr.id, job: pr.job ? lt(pr.job, pr.ui_lang) : '', about: pr.about ? lt(pr.about, pr.ui_lang) : '', photos: pr.photo_url ? [pr.photo_url] : [], dist: pr.dist, langs: pr.ui_lang ? langName(pr.ui_lang) : '', since: (pr.created_at || '').slice(0, 4), rating: null, items: lstAll().concat(ADS, PARCELS).filter(x => x.seller && x.seller.uid === pr.id), reviews: [] }; }
  if (n === '@me') { const m = S.me || {}; return { name: '@me', display: m.name || t('you'), job: m.job, about: m.about, dist: m.dist, langs: m.langs, since: m.since, rating: null, photos: m.photos || [], me: true }; }
  const items = ADS.concat(HELP, PARCELS).filter(x => x.seller && x.seller.name === n);
  const s = (items[0] && items[0].seller) || {};
  const ab = (window.ABOUT || {})[n] || {};
  return { name: n, display: n, job: ab.job, about: ab.about, dist: s.dist, langs: s.langs, since: s.since || '2025', rating: s.rating, items, reviews: (window.PREVIEWS || {})[n] || [] };
}
const FXL = (k) => L(FX[k]);
const VER = new Set(window.VERIFIED || []);
const vmark = (n) => n === '@nk' ? `<span class="vmk">${small('shield')}</span>` : (window.LIVE && LV.byName(n) ? LV.byName(n).verified : VER.has(n)) ? `<span class="vmk" title="${t('v_nakhlio')}">${small('check')}</span>` : '';
let HELPS = null;
function helpsOf(n) { if (!HELPS) { HELPS = {}; const all = [].concat(...Object.values(POSTS), FAMILY); for (const x of all) { HELPS[x.who] = (HELPS[x.who] || 0) + (x.helped || 0); for (const a of x.a || []) HELPS[a.who] = (HELPS[a.who] || 0) + (a.helped || 0); } } return HELPS[n] || 0; }
function badgesOf(n, p) { const b = []; if (VER.has(n)) b.push('verified'); const h = helpsOf(n); if (h >= 30) b.push('mentor'); else if (h >= 10) b.push('helper'); if (p && p.rating >= 4.5 && (p.reviews || []).length >= 3) b.push('seller'); return b; }
const BADGE_UI = { verified: ['shield', () => t('v_nakhlio'), 'b_verified_d'], helper: ['star', () => FXL('b_helper'), 'b_helper_d'], mentor: ['star', () => FXL('b_mentor'), 'b_mentor_d'], seller: ['tag', () => FXL('b_seller'), 'b_seller_d'] };
const daysTo = (d) => Math.ceil((new Date(d + 'T23:59:59+03:00') - Date.now()) / 864e5);
function docsDue() { const out = []; for (const d of DOCS) { const v = (S.docs || {})[d.k]; if (v) { const n = daysTo(v); if (n <= 30) out.push({ d, n }); } } return out.sort((a, b) => a.n - b.n); }
function docsBlock() {
  const rows = DOCS.map(d => { const v = (S.docs || {})[d.k]; const n = v ? daysTo(v) : null; const st = n == null ? '' : n < 0 ? `<b class="dstat bad">${FXL('expired')}</b>` : `<b class="dstat ${n <= 30 ? 'bad' : n <= 60 ? 'warn' : ''}">${FXL('left_n')} <span class="num">${nf(n)}</span></b>`;
    return `<button data-act="docedit" data-v="${d.k}"><i class="b-palm c-palm">${ic(d.icon)}</i><span class="grow">${esc(L(d.name))}<small class="num">${v ? esc(v) : t('add')}</small></span>${st || ic('plus', 'chev')}</button>`; }).join('');
  return `<div class="block" id="docs"><h4>${FXL('docs_t')}</h4><p class="note" style="margin:0 0 10px">${FXL('docs_d')}</p><div class="plist">${rows}</div></div>`;
}
function accBlock() {
  const m = S.me || {};
  const row = (k, icn, label, val) => `<button data-act="accedit" data-v="${k}"><i class="b-sky c-sky">${ic(icn)}</i><span class="grow">${label}<small dir="ltr" style="text-align:start">${val ? esc(val) : t('add')}</small></span>${ic('chev', 'flip chev')}</button>`;
  return `<div class="block"><h4>${FXL('acc_t')}</h4><p class="note" style="margin:0 0 10px">${FXL(LV ? 'acc_d_live' : 'acc_d')}</p><div class="plist">${row('phone', 'phone', t('phone_l'), m.phone)}${row('email', 'globe', t('email_l'), m.email)}
    <label class="optrow"><i class="b-palm c-palm">${ic('shield')}</i><span class="grow">${FXL('faceid')}<small>${FXL('faceid_d')}</small></span><input type="checkbox" id="faceid" ${S.faceidCred ? 'checked' : ''}></label></div></div>`;
}
function accSheet(k) {
  const w = sheet(`<h3>${k === 'phone' ? t('phone_l') : t('email_l')}</h3><div class="field"><input id="accv" dir="ltr" ${k === 'phone' ? 'type="tel" inputmode="tel" placeholder="+966 5X XXX XXXX"' : 'type="email" inputmode="email" placeholder="name@mail.com"'} value="${esc(S.me[k] || '')}"></div><button class="btn green full" id="accsave" style="margin-top:12px">${t('save_l')}</button>`);
  if (LV && k === 'email') { w.remove(); toast(FXL('email_fixed')); return; }
  w.querySelector('#accsave').addEventListener('click', () => { const v = w.querySelector('#accv').value.trim(); const ok = k === 'phone' ? /^\+?[\d\s-]{9,16}$/.test(v) : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if (!ok) { w.querySelector('#accv').focus(); w.querySelector('#accv').style.borderColor = 'var(--rose)'; return; } S.me[k] = v; save(); w.remove(); toast(t('saved_ok')); render(); });
}
function badgesBlock(n, p, me) {
  const got = badgesOf(n, p);
  const keys = me ? ['verified', 'helper', 'mentor', 'seller'] : got;
  if (!keys.length) return '';
  return `<div class="block"><h4>${FXL('b_t')}</h4><div class="blist">${keys.map(k => { const [i, nm, d] = BADGE_UI[k]; return `<div class="bitem ${got.includes(k) ? 'on' : ''}"><i>${ic(i)}</i><span><b>${esc(nm())}</b><small>${esc(FXL(d))}</small></span></div>`; }).join('')}</div>${me && !got.length ? `<p class="note" style="margin-top:8px">${FXL('b_none')}</p>` : ''}</div>`;
}
const pBtn = (n, inner, cls) => n === '@nk' ? `<span class="pbtn ${cls || ''}">${inner}</span>` : `<button class="pbtn ${cls || ''}" data-act="profile" data-v="${esc(n)}">${inner}</button>`;
function profileHtml(n) {
  const p = person(n); const me = !!p.me;
  const items = me ? (LV ? lstAll().concat(ADS, PARCELS).filter(x => x.seller && x.seller.uid === meU()) : myAds()) : p.items;
  const reviews = me ? [] : p.reviews;
  const badges = `${LV ? '' : `<span class="vb">${small('check')}${t('v_phone')}</span>`}${LV || me || p.rating >= 4.8 ? `<span class="vb">${small('check')}${t('v_email')}</span>` : ''}${me ? '' : badgesOf(n, p).map(k => `<span class="vb gold">${small(BADGE_UI[k][0])}${esc(BADGE_UI[k][1]())}</span>`).join('')}`;
  const photos = p.photos || [];
  return `<div class="phead"><div class="pcover">${skyline()}</div>
    <div class="pmain-row">${photos[0] ? `<span class="av xl" style="background:url(${photos[0]}) center/cover"></span>` : `<span class="av xl ill">${avatarSvg(me ? (S.me ? S.me.name + '@' : 'guest') : n)}</span>`}
      <div class="pid"><h2>${esc(p.display)}${me ? (LV && (LV.profile || {}).verified ? `<span class="vmk" title="${t('v_nakhlio')}">${small('check')}</span>` : '') : vmark(n)}</h2>${p.job ? `<div class="pjob">${esc(txt(p.job))}</div>` : ''}</div></div>
    <div class="badges">${badges}</div>${me && LV && LV.user && !(LV.profile || {}).verified ? `<button class="vfbtn" data-act="vfopen">${small('check')}<span><b>${FXL('vf_t')}</b><small>${FXL('vf_short')}</small></span>${ic('chev', 'flip chev')}</button>` : ''}
    <div class="pstats"><div><b class="num">${p.rating ? '★ ' + nf(p.rating, 1) : '—'}</b><small>${t('reviews_l')} · <span class="num">${nf(reviews.length)}</span></small></div><div><b class="num">${nf(items.length)}</b><small>${t('listings_l')}</small></div><div><b class="num">${esc(p.since || '2026')}</b><small>${t('since_l')}</small></div></div>
    <div class="pmeta">${p.dist ? `<span>${small('pin')}${esc(loc(p.dist))}</span>` : ''}${p.langs ? `<span>${small('globe')}${esc(p.langs)}</span>` : ''}</div>
    ${p.about ? `<p class="pabout">${esc(txt(p.about))}</p>` : ''}
    ${photos.length > 1 ? `<div class="pphotos">${photos.map(u => `<span style="background-image:url(${u})"></span>`).join('')}</div>` : ''}
    <div class="pact">${me ? `<button class="btn soft full" data-act="go" data-v="editprofile">${small('user')}${t('edit_profile')}</button>` : `${LV ? (LV.byName(n) ? `<button class="btn primary mgw1" data-act="mgwrite" data-v="${LV.byName(n).id}">${window.mgLogo ? mgLogo('sec') : ''}${MG_T && MG_T.write_mg ? L(MG_T.write_mg) : 'Magaam'}</button>` : '') : `<button class="btn primary" data-act="dm" data-v="${esc(n)}">${ic('chat')}${t('dm')}</button>`}<button class="btn soft" data-act="reportuser" aria-label="${t('report_user')}">${ic('flag')}</button>`}</div>
  </div>
  ${me ? docsBlock() + accBlock() : ''}${badgesBlock(n, p, me)}
  <div class="block"><h4>${t('listings_l')}</h4>${items.length ? `<div class="list">${items.map(x => x.section && LST[x.section] ? lstCard(x) : PARCELS.includes(x) ? parcelRow(x) : HELP.includes(x) ? helpRow(x) : adRow(x)).join('')}</div>` : `<p class="note">${t('no_listings')}</p>`}</div>
  ${me ? '' : `<div class="block"><h4>${t('reviews_l')}</h4>${reviews.length ? reviews.map(r => `<div class="review"><div class="who">${avatar(r.who, 'sm')}${pBtn(r.who, esc(r.who) + vmark(r.who))}<span class="stars">${ic('star').repeat(r.stars)}</span></div><p>${esc(L(r.text))}</p></div>`).join('') : `<p class="note">${t('no_reviews')}</p>`}</div>`}`;
}
V.person = (p) => ({ tabs: true, html: topbar(t('profile_l')) + `<div class="wrap narrow">${profileHtml(p.id)}</div>` });
V.editprofile = () => {
  const d = Object.assign({}, S.me, { photos: (S.me.photos || []).slice(), errs: {} });
  setTimeout(() => {
    const scope = root.querySelector('#pform'); if (!scope) return;
    d._rerender = () => { scope.innerHTML = profileForm(d, true); bindProfileForm(scope, d); };
    bindProfileForm(scope, d);
    root.querySelector('#psave').addEventListener('click', () => { collect(scope, d); const e = validate(d, true); if (Object.keys(e).length) { reg.errs = e; scope.innerHTML = profileForm(d, true); bindProfileForm(scope, d); reg.errs = {}; return; }
      if (LV && S.me.live) { (async () => { try { let photo_url = (d.photos || [])[0] || null; if (photo_url && photo_url.startsWith('data:')) photo_url = await LV.upload(photo_url, 'avatar'); const pr = await LV.updateProfile({ name: d.name, about: d.about || '', job: d.job || '', dist: d.dist || '', photo_url }); S.me = meFrom(pr); save(); toast(t('saved_ok')); back(); } catch (e) { toast(FXL('send_fail')); console.warn(e); } })(); return; }
      Object.assign(S.me, { name: d.name, email: d.email, photos: d.photos, about: d.about, job: d.job, dist: d.dist }); save(); toast(t('saved_ok')); back(); });
  }, 0);
  return { html: topbar(t('edit_profile')) + `<div class="wrap narrow"><div id="pform">${profileForm(d, true)}</div><button class="btn primary full" id="psave" style="margin-top:18px">${t('save_l')}</button></div>` };
};

/* ---------- Nakhlio Services ---------- */
const ST = (k) => L(SVC_TEXT[k]);
function svcFind(id) { for (const c of SVC_CATS) { const it = c.items.find(x => x.id === id); if (it) return { cat: c, item: it }; } return null; }
const svcTile = (c) => `<button class="topic" data-act="go" data-v="scat" data-id="${c.k}"><i class="b-${c.c} c-${c.c}">${ic(c.icon)}</i><span>${esc(L(c.name))}<small class="num">${nf(c.items.length)}</small></span></button>`;
const svcRow = (c, it) => `<button class="row-card" data-act="go" data-v="svc" data-id="${it.id}"><span class="thumb b-${c.c} c-${c.c}" style="display:flex;align-items:center;justify-content:center">${ic(c.icon).replace('<svg', '<svg style="width:30px;height:30px"')}</span><span class="grow">
  <span class="sub" style="display:flex;gap:6px;align-items:center;margin:0 0 3px;flex-wrap:wrap">${esc(L(c.name))}<span class="tag green">${small('shield')}${ST(c.vetted ? 'vetted' : 'licensed')}</span></span>
  <span class="ttl" style="display:block">${esc(L(it.title))}</span>
  <span style="display:flex;justify-content:space-between;gap:8px;margin-top:5px"><span class="price">${esc(L(it.price))}</span><span class="sub" style="display:inline-flex;gap:4px;align-items:center;margin:0">${small('clock')}${esc(L(it.time))}</span></span></span></button>`;
V.services = (p) => liveServices(p || {});
const _oldSvc = (p) => ({ tabs: true, html: topbar(ST('title')) + `<div class="wrap">
  <div class="card svc-hero"><span class="svc-badge">${logo('rgba(255,255,255,.14)')}</span><div><b>${ST('title')}</b><p>${ST('intro')}</p></div></div>
  <div class="banner green" style="margin-top:12px">${ic('shield')}<div>${ST('only')}</div></div>
  <div class="topics" style="margin-top:14px">${SVC_CATS.map(svcTile).join('')}</div>
  <div class="sec"><h3>${ST('popular')}</h3></div>
  <div class="list">${SVC_CATS.map(c => svcRow(c, c.items[0])).join('')}</div></div>` });
V.scat = () => V.services({});
const _oldScat = (p) => { const c = SVC_CATS.find(x => x.k === p.id); return { tabs: true, html: topbar(L(c.name)) + `<div class="wrap">
  <div class="banner green">${ic('shield')}<div>${ST('intro')}</div></div>
  <div class="list" style="margin-top:14px">${c.items.map(it => svcRow(c, it)).join('')}</div></div>` }; };
V.svc = () => V.services({});
const _oldSvcPage = (p) => {
  const f = svcFind(p.id); if (!f) return V.services(); const c = f.cat, it = f.item;
  return { raw: true, cta: `<div class="p"><b class="num">${esc(L(it.price))}</b><small>${esc(L(it.time))}</small></div><button class="btn primary" data-act="sorder" data-v="${it.id}">${ic('send', 'flip')}${ST('order')}</button>`, html: `<div class="item-head svc-head b-${c.c}"><div class="float"><button class="ibtn" data-act="back" aria-label="${t('back')}">${ic('back', 'flip')}</button><span class="fr">${homeBtn()}</span></div><span class="big-ic c-${c.c}">${ic(c.icon)}</span></div>
  <div class="sheetbody wrap">
    <span class="tag green">${small('shield')}${ST(c.vetted ? 'vetted' : 'licensed')}</span>
    <h2 class="d-title" style="margin-top:8px">${esc(L(it.title))}</h2>
    <div class="d-sub"><span>${small(c.icon)}${esc(L(c.name))}</span><span>${small('clock')}${ST('time')}: ${esc(L(it.time))}</span></div>
    <div class="block"><h4>${ST('includes')}</h4><div class="svc-list">${it.inc.map(x => `<span>${small('check')}${esc(L(x))}</span>`).join('')}</div></div>
    <div class="block"><h4>${ST('need')}</h4><div class="svc-list need">${it.need.map(x => `<span>${small('contract')}${esc(L(x))}</span>`).join('')}</div></div>
    <div class="block"><h4>${ST('how')}</h4><ol class="svc-steps">${SVC_TEXT.steps.map((s, i) => `<li><span class="n num">${nf(i + 1)}</span><span>${esc(L(s))}</span></li>`).join('')}</ol></div>
    <p class="note" style="margin-top:18px">${ST('req')} <b class="num">${it.id}</b></p>
  </div>` };
};
function orderSheet(id) {
  const f = svcFind(id); if (!f) return; const it = f.item; let how = 'chat', when = 't_now';
  const w = sheet(`<h3>${ST('order')}</h3><p class="note">${esc(L(it.title))} · ${esc(L(it.price))}</p>
    <div class="field"><label>${ST('contact_how')}</label><div class="seg" id="ohow"><button type="button" class="on" data-v="chat">${small('chat')} ${ST('by_chat')}</button><button type="button" data-v="call">${small('phone')} ${ST('by_call')}</button></div>
      <small class="hint" dir="ltr" style="text-align:start">${esc(S.me ? S.me.phone : '')}</small></div>
    <div class="field"><label>${ST('when')}</label><div class="chips" id="owhen" style="padding:0;margin:0">${['t_now', 't_morning', 't_evening'].map((k, i) => `<button type="button" class="chip ${i ? '' : 'on'}" data-v="${k}">${ST(k)}</button>`).join('')}</div></div>
    <div class="field"><label for="ocomm">${ST('comment')} <span class="opt-l">${t('optional')}</span></label><textarea id="ocomm" rows="3" placeholder="${ST('comment_ph')}"></textarea></div>
    <button class="btn primary full" style="margin-top:16px" id="ogo">${ic('send', 'flip')}${ST('order')}</button>`);
  w.querySelectorAll('#ohow button').forEach(b => b.addEventListener('click', () => { how = b.dataset.v; w.querySelectorAll('#ohow button').forEach(x => x.classList.toggle('on', x === b)); }));
  w.querySelectorAll('#owhen button').forEach(b => b.addEventListener('click', () => { when = b.dataset.v; w.querySelectorAll('#owhen button').forEach(x => x.classList.toggle('on', x === b)); }));
  w.querySelector('#ogo').addEventListener('click', () => {
    const cm = w.querySelector('#ocomm').value.trim();
    const msg = `${ST('req')}: ${L(it.title)} (${id}). ${ST('contact_how')}: ${how === 'chat' ? ST('by_chat') : ST('by_call')}. ${ST('when')}: ${ST(when)}.${cm ? ' ' + cm : ''}`;
    if (LV && S.me) { w.remove(); LV.supportChat(id).then(async c => { await LV.send(c.id, msg, lang); S.chats[id] = { live: true, cid: c.id, kind: 'support', topic: id, t: Date.now(), msgs: [] }; save(); toast(ST('sent')); go('chat', { id, draft: '' }); loadChat(id); }).catch(e => { toast(FXL('send_fail')); console.warn(e); }); return; }
    S.chats[id] = S.chats[id] || { msgs: [] }; S.chats[id].lang = lang; S.chats[id].t = Date.now();
    S.chats[id].msgs.push({ from: 'me', text: msg }); save(); w.remove(); toast(ST('sent'));
    go('chat', { id, draft: '' });
    setTimeout(() => { const ty = document.getElementById('typing'); if (ty) ty.innerHTML = '<div class="bubble op typing"><i></i><i></i><i></i></div>'; }, 400);
    setTimeout(() => { S.chats[id].msgs.push({ from: 'op', text: SVC_TEXT.reply }); save(); if (cur().v === 'chat' && cur().id === id) render(); }, 2000);
  });
}

/* chats */
function listingInfo(id) {
  if (id.startsWith('D:')) { const uid = id.slice(2); return { title: pname(uid), person: pname(uid), uid, price: '', agency: 'Magaam' }; }
  if (id.startsWith('O:')) { const c = S.chats[id] || {}; const nmx = pname(c.user1) + ' ↔ ' + pname(c.user2); return { title: nmx, person: nmx, uid: c.user1, price: '', agency: FXL('read_only'), watch: true }; }
  if (id.startsWith('A:')) { const c = S.chats[id] || {}; const inner = c.topic ? listingInfo(c.topic) : null; return { title: pname(c.user1) + (inner && c.topic ? ' · ' + inner.title : ''), person: pname(c.user1), uid: c.user1, price: c.topic || '', agency: t('operator_panel'), admin: true }; }
  if (id === 'support') return { title: t('operator'), price: '', agency: t('operator'), svc: SVC_CATS[0] };
  if (id.startsWith('U:')) return { title: id.slice(2), person: id.slice(2), price: '', agency: '—' };
  if (id.startsWith('SV-')) { const f = svcFind(id); if (f) return { title: L(f.item.title), svc: f.cat, price: L(f.item.price), agency: ST(f.cat.vetted ? 'vetted' : 'licensed') + ' · ' + L(f.cat.name) }; }
  const h = HOUSING.find(x => x.id === id); if (h) return { title: L(h.title), photo: h.photos[0], price: money(h.price) + ' ' + termSuffix(h.term), agency: h.agency };
  const x = TRANSPORT.find(v => v.id === id); if (x) return { title: x.model, photo: x.photo, price: money(x.price) + ' ' + termSuffix(x.term, 1), agency: 'Madinah Rent Partners' };
  return { title: id, photo: 'liv8', price: '', agency: '—' };
}
const svcThumb = (c, sz) => `<span class="thumb b-${c.c} c-${c.c}" style="display:flex;align-items:center;justify-content:center;${sz || ''}">${ic(c.icon).replace('<svg', '<svg style="width:26px;height:26px"')}</span>`;
const chatThumb = (li) => li.svc ? svcThumb(li.svc, 'width:56px;height:56px;border-radius:16px') : li.person ? `<span class="thumb av ill" style="width:56px;height:56px;border-radius:18px">${avatarSvg(li.person)}</span>` : `<span class="thumb"><img loading="lazy" decoding="async" src="${img(li.photo)}" alt=""></span>`;
V.chats = () => {
  if (!S.me) return guestLock(t('chats_title'), t('chats_guest'));
  if (LV && V.mgfeed) return V.mgfeed();
  if (LV) liveSyncChats();
  const ids = Object.keys(S.chats).filter(k => !k.startsWith('A:') && !k.startsWith('O:')).sort((a, b) => (S.chats[b].t || 0) - (S.chats[a].t || 0));
  return { tabs: true, html: topbar(t('chats_title'), { noBack: true }) + `<div class="wrap chat-list narrow">${ids.length ? `<div class="list one">${ids.map(id => { const c = S.chats[id]; const li = listingInfo(id); const last = c.msgs[c.msgs.length - 1]; return `<button class="row-card" data-act="go" data-v="chat" data-id="${id}">${chatThumb(li)}<span class="grow"><span class="ttl" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(li.title)}</span><span class="sub" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${last ? esc(txt(last.text)) : ''}</span><span class="sub" style="display:block;color:var(--palm);font-weight:700">${li.person ? t('dm') : t('operator') + (id === 'support' ? '' : ' · ' + id)}</span></span></button>`; }).join('')}</div>` : emptyBlock(t('chats_empty'), 'chat').replace(t('nothing_d'), '')}</div>` };
};
V.chat = (p) => {
  const id = p.id; const c = S.chats[id] || { msgs: [] }; const li = listingInfo(id); const dmChat = !!li.person;
  if (c.live && !p._l) { p._l = 1; loadChat(id); }
  const liveB = (m, i) => { trMsg(m); const shown = m.tr && !m.showOrig ? m.tr : m.text; const who_ = LV && m.who === LV.SYS ? FXL('nk_admin') : id.startsWith('O:') ? pname(m.who) : id.startsWith('A:') ? pname(c.user1) : id.startsWith('D:') ? li.person : t('operator');
    return m.from === 'me' ? `<div class="bubble me">${esc(m.text)}</div>` : `<div class="bubble op">${esc(shown)}${m.tr ? `<button class="tr" data-act="orig" data-v="${i}">${small('translate')}${m.showOrig ? t('show_translation') : t('auto_tr') + ' · ' + t('show_original')}</button>` : ''}<small>${esc(m.who && LV && m.who !== c.user1 && id.startsWith('A:') ? pname(m.who) : who_)}${id.startsWith('D:') && m.mid ? ` · <button class="tr" style="display:inline" data-act="lrepm" data-v="${m.mid}">${t('report')}</button>` : ''}</small></div>`; };
  const bubbles = c.live ? c.msgs.map(liveB).join('') : c.msgs.map((m, i) => m.from === 'me' ? `<div class="bubble me">${esc(m.text)}${m.num ? `<small>${small('phone')} ${t('number_shared')}</small>` : ''}</div>`
    : `<div class="bubble op">${esc(m.showOrig ? m.text.ar : L(m.text))}${dmChat ? `<span class="tr">${small('translate')}${t('auto_tr')}</span>` : lang !== 'ar' ? `<button class="tr" data-act="orig" data-v="${i}">${small('translate')}${m.showOrig ? t('show_translation') : t('translated') + ' · ' + t('show_original')}</button>` : ''}<small>${esc(dmChat ? li.person : t('operator'))}</small></div>`).join('');
  const head = li.uid ? `<button class="pbtn" data-act="${id.startsWith('D:') ? 'mgp' : 'noop'}" data-v="${li.uid}">${liveAv(li.uid, 'lg')}</button><h1 style="font-size:16px">${esc(li.person)}<small style="display:block;font-size:12px;color:var(--ink-3);font-weight:600">${id.startsWith('A:') ? esc(t('operator_panel')) : id.startsWith('O:') ? esc(FXL('read_only')) : 'Magaam'}</small></h1>` : dmChat ? `${pBtn(li.person, avatar(li.person, 'lg'))}<h1 style="font-size:16px">${pBtn(li.person, esc(li.person))}<small style="display:block;font-size:12px;color:var(--palm);font-weight:700">● ${t('online')}</small></h1>`
    : `<span style="width:40px;height:40px;flex:none">${logo()}</span><h1 style="font-size:16px">${t('operator')}<small style="display:block;font-size:12px;color:var(--palm);font-weight:700">● ${t('online')}</small></h1>`;
  return { composer: id.startsWith('O:') ? null : 'chat', html: `<div class="topbar"><button class="ibtn" data-act="back" aria-label="${t('back')}">${ic('back', 'flip')}</button>${head}${homeBtn()}</div>
  <div class="wrap chat-wrap">
    ${id === 'support' ? `<div class="banner" style="font-size:13px">${ic('headset')}<div><b>${XL('support_t')}</b><br>${XL('support_d')}</div></div>` : dmChat ? '' : `<button class="listing-pin" data-act="openlisting" data-v="${id}">${li.svc ? svcThumb(li.svc, 'width:48px;height:48px;border-radius:10px') : `<img loading="lazy" decoding="async" src="${img(li.photo)}" alt="">`}<span style="text-align:start;min-width:0"><b>${esc(li.title)}</b><small class="num">${esc(li.price)}${li.price ? ' · ' : ''}${id}</small></span></button>`}
    ${id.startsWith('O:') ? `<div class="banner" style="font-size:12.5px">${ic('shield')}<div>${FXL('watch_dm')}</div></div>` : `<div class="banner green" style="font-size:12.5px">${ic('lock')}<div>${t('privacy_note')}</div></div>`}
    ${bubbles}<div id="typing"></div>
  </div>` };
};
V.saved = () => {
  const items = S.saved.map(id => (LV ? lstFind(id) : null) || (LV ? null : HOUSING.find(h => h.id === id) || TRANSPORT.find(x => x.id === id))).filter(Boolean);
  return { tabs: true, html: topbar(t('saved_title'), { noBack: true }) + `<div class="wrap">${items.length ? `<div class="list">${items.map(x => x.section ? lstCard(x) : x.kind ? trCard(x) : houseCard(x)).join('')}</div>` : emptyBlock(t('saved_empty'))}</div>` };
};
/* v95: red number = people waiting for "Administrator" (shown while the admin uses the personal account) */
const admWaitN = () => (canAdmin() && !isAdmin() && window.__admWait) || 0;
const admWaitB = () => admWaitN() ? `<em class="admwait num">${admWaitN() > 99 ? '99+' : admWaitN()}</em>` : '';
function admWaitPoll() { if (!LV || !LV.admWait || !canAdmin()) return; if (isAdmin() || document.hidden) return; LV.admWait().then(n => { if (n !== (window.__admWait || 0)) { window.__admWait = n; render(); } }).catch(() => {}); }
setInterval(admWaitPoll, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) admWaitPoll(); });
window.NK_admWaitB = admWaitB;
const admSwitch = () => canAdmin() && LV ? `<button class="admswitch ${isAdmin() ? 'on' : ''}" data-act="admmode"><span class="admsw-ic">${isAdmin() ? ic('user') : logo()}</span><span class="grow"><b>${FXL(isAdmin() ? 'adm_mode_off' : 'adm_mode_on')}${admWaitB()}</b><small>${isAdmin() ? esc(S.me.name || '') : FXL('adm_mode_d')}</small></span>${ic('chev', 'flip chev')}</button>` : '';
V.profile = () => isAdmin() && LV ? adminProfile() : ({ tabs: true, html: topbar(t('profile_title'), { noBack: true }) + `<div class="wrap narrow">${admSwitch()}
  ${S.me ? profileHtml('@me') : `<div class="phead"><div class="pcover">${skyline()}</div><div class="pmain-row"><span class="av xl b-date c-date">${t('guest')[0]}</span><div class="pid"><h2>${t('guest')}</h2></div></div><p class="pabout">${t('guest_d')}</p><div class="pact"><button class="btn primary full" data-act="startreg">${ic('user')}${t('create_profile')}</button></div></div>`}
  <div class="plist" style="margin-top:18px">
    <button data-act="go" data-v="lang"><i class="b-palm c-palm">${ic('globe')}</i><span class="grow">${t('language')}<small>${esc((LANGS.find(l => l.code === lang) || {}).name)}</small></span>${ic('chev', 'flip chev')}</button>
    ${LV && S.me ? `<button data-act="setpw"><i class="b-clay c-clay">${ic('shield')}</i><span class="grow">${FXL('pw_l')}<small>${FXL('pw_row_d')}</small></span>${ic('chev', 'flip chev')}</button>` : ''}
    ${LV && S.me ? `<button data-act="notifset"><i class="b-sky c-sky">${ic('siren')}</i><span class="grow">${FXL('notif_t')}</span>${ic('chev', 'flip chev')}</button>` : ''}
    ${LV ? `<button data-act="support"><i class="b-date c-date">${ic('headset')}</i><span class="grow">${XL('support_t')}<small>${XL('support_d')}</small></span>${ic('chev', 'flip chev')}</button>` : ''}
    <button data-act="sharesite"><i class="b-palm c-palm">${ic('share')}</i><span class="grow">${XL('share_site')}<small>${XL('share_site_d')}</small></span>${ic('chev', 'flip chev')}</button>
    <button data-act="go" data-v="saved"><i class="b-rose c-rose">${ic('heart')}</i><span class="grow">${t('saved_title')}<small class="num">${nf(S.saved.length)}</small></span>${ic('chev', 'flip chev')}</button>
    <button data-act="rules"><i class="b-date c-date">${ic('info')}</i><span class="grow">${t('rules')}</span>${ic('chev', 'flip chev')}</button>
    <button data-act="go" data-v="about"><i class="b-sky c-sky">${ic('home')}</i><span class="grow">${t('about')}</span>${ic('chev', 'flip chev')}</button>
  </div>
  ${isAdmin() ? '' : '<!--'}<div class="plist" style="margin-top:14px"><button data-act="go" data-v="operator"><i class="b-clay c-clay">${ic('headset')}</i><span class="grow">${t('operator_panel')}<small>${t('operator_panel_d')}</small></span>${ic('chev', 'flip chev')}</button></div>${isAdmin() ? '' : '-->'}
  <div class="plist" style="margin-top:14px">${S.me ? '' : '<!--'}<button data-act="logout"><i class="b-sky c-sky">${ic('back', 'flip')}</i><span class="grow">${t('logout')}<small dir="ltr" style="text-align:start">${esc(S.me ? [S.me.phone, S.me.email].filter(Boolean).join(' · ') : '')}</small></span></button>${isAdmin() ? `<button data-act="reset"><i class="b-rose c-rose">${ic('x')}</i><span class="grow">${t('reset')}</span></button>` : ''}${S.me ? '' : '-->'}</div>
  </div>` });
const USE_LIM = { db: 500 * 1048576, files: 1024 * 1048576 };
const bytesTxt = (b) => b >= 1073741824 ? +(b / 1073741824).toFixed(2) + ' GB' : b >= 1048576 ? (b / 1048576).toFixed(b >= 104857600 ? 0 : 1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
const usePct = (b, lim) => Math.min(100, b / lim * 100);
const pctTxt = (p) => p > 0 && p < 1 ? '<1%' : Math.round(p) + '%';
function usageMax() { const u = DATA['adm:usage'] && DATA['adm:usage'].v; return u ? Math.max(usePct(u.db, USE_LIM.db), usePct(u.files, USE_LIM.files)) : null; }
function usageCard(cls) {
  const u = want('adm:usage', () => LV.usage()); if (u === undefined) return `<div class="usecard ${cls || ''}"><b>${FXL('use_t')}</b><p class="note" style="margin:8px 0 0">…</p></div>`; if (!u) return '';
  const row = (label, b, lim) => { const p = usePct(b, lim); const lv = p >= 85 ? 'bad' : p >= 60 ? 'mid' : 'ok';
    return `<div class="userow"><div class="usetop"><span>${label}</span><b class="num ${lv}">${pctTxt(p)}</b></div><div class="usebar"><i class="${lv}" style="width:${Math.max(p, 1.5).toFixed(1)}%"></i></div><small class="num">${bytesTxt(b)} / ${bytesTxt(lim)}</small></div>`; };
  const mx = usageMax(); const st = mx >= 85 ? 'use_full' : mx >= 60 ? 'use_warn' : 'use_ok';
  return `<div class="usecard ${cls || ''}"><div class="usehd"><b>${FXL('use_t')}</b><span class="num ${mx >= 85 ? 'bad' : mx >= 60 ? 'mid' : 'ok'}">${pctTxt(mx)}</span></div>${row(FXL('use_db'), u.db, USE_LIM.db)}${row(FXL('use_files'), u.files, USE_LIM.files)}
    <p class="usest ${mx >= 85 ? 'bad' : mx >= 60 ? 'mid' : 'ok'}">${FXL(st)}</p><p class="usecnt num">${nf(u.msgs)} ${FXL('use_msgs')} · ${nf(u.items)} ${FXL('use_items')} · ${nf(u.nfiles)} ${FXL('use_nfiles')}</p><p class="usecnt">${FXL('use_live')}</p></div>`;
}
function adminProfile() {
  const st = want('adm:stats', () => LV.stats()) || {};
  const row = (act, v, k, icn, label, n) => `<button data-act="${act}" ${v ? `data-v="${v}"` : ''} ${k ? `data-k="${k}"` : ''}><i class="b-palm c-palm">${ic(icn)}</i><span class="grow">${label}</span>${n ? `<span class="tag green num">${nf(n)}</span>` : ''}${ic('chev', 'flip chev')}</button>`;
  return { tabs: true, html: topbar(FXL('adm_badge'), { noBack: true }) + `<div class="wrap narrow">
    <div class="admcard"><span class="admlogo">${logo()}</span><h2>${FXL('nk_admin')}</h2><p>${isOwner() ? FXL('owner_l') : FXL('adm')}</p><div class="admnums"><button data-act="admusers" data-v="all"><b class="num">${st.users == null ? '…' : nf(st.users)}</b><small>${FXL('st_users')} Nakhlio</small></button><button data-act="admusers" data-v="mg"><b class="num">${st.mg_users == null ? '…' : nf(st.mg_users)}</b><small>${FXL('st_mg_users')}</small></button><button data-act="admusers" data-v="new7"><b class="num">${st.new7 == null ? '…' : nf(st.new7)}</b><small>${FXL('st_new7')}</small></button></div></div>
    ${usageCard()}
    <div class="plist" style="margin-top:14px">${row('admop', 'chats', '', 'headset', FXL('tab_chats'), st.support)}${row('admop', 'reports', '', 'flag', FXL('tab_reports'), st.reports)}${row('admop', 'verify', '', 'check', FXL('tab_verify'), st.verify)}${row('admop', 'users', '', 'users', FXL('tab_users'), st.users)}</div>
    <div class="plist" style="margin-top:14px"><button data-act="setpw"><i class="b-clay c-clay">${ic('shield')}</i><span class="grow">${FXL('pw_l')}</span>${ic('chev', 'flip chev')}</button><button data-act="notifset"><i class="b-sky c-sky">${ic('siren')}</i><span class="grow">${FXL('notif_t')}</span>${ic('chev', 'flip chev')}</button><button data-act="go" data-v="lang"><i class="b-palm c-palm">${ic('globe')}</i><span class="grow">${t('language')}</span>${ic('chev', 'flip chev')}</button></div>
    <div style="margin-top:14px">${admSwitch()}</div></div>` };
}
V.about = () => ({ tabs: true, html: topbar(t('about')) + `<div class="wrap"><div class="card" style="text-align:center"><div style="width:72px;margin:0 auto 10px">${logo()}</div><b style="font-size:20px">Nakhlio</b><p style="margin:10px 0 0;line-height:1.6">${t('about_text')}</p></div>
  ${LV ? '' : `<div class="kv" style="margin-top:14px"><div><span>${t('license')}</span><b>FAL-1200000000 (${t('example')})</b></div></div><p class="note" style="margin-top:14px;text-align:center">${t('photo_credit')}</p>`}<button class="banner" style="margin-top:14px;width:100%;text-align:start" data-act="rules">${ic('info')}<div><b>${t('rules_title')}</b>${t('rules_text').split('<br>')[0]}</div></button></div>` });
V.lang = () => ({ tabs: true, html: topbar(t('language')) + `<div class="wrap"><div class="langs" style="margin-top:4px">${LANGS.map(l => `<button class="lang ${l.code === lang ? 'on' : ''}" data-act="setlang" data-v="${l.code}" dir="${l.dir}"><b>${l.name}</b><small>${l.latin}</small></button>`).join('')}</div></div>` });
function admUserSheet(uid) {
  const u = LV.cached(uid); if (!u) return; const meId = meU();
  const canBan = !u.is_owner && uid !== meId && (isOwner() || !u.is_admin);
  const btn = (act, label, cls) => `<button class="btn ${cls || 'soft'} full" style="margin-top:8px" data-x="${act}">${label}</button>`;
  const w = sheet(`<div style="display:flex;gap:12px;align-items:center">${liveAv(uid, 'lg')}<div><h3 style="margin:0">${esc(u.name || '…')}</h3><small class="note">${u.is_owner ? FXL('owner_l') : u.is_admin ? FXL('adm') : ''}${u.banned ? ' · ' + FXL('banned_l') : ''}</small></div></div>
    ${btn('open', t('open'))}${uid !== meId ? btn('verify', FXL(u.verified ? 'act_unverify' : 'act_verify')) + btn('warn', FXL('act_warn')) : ''}${canBan ? btn('ban', FXL(u.banned ? 'act_unban' : 'act_ban'), u.banned ? 'soft' : 'soft') : ''}${isOwner() && uid !== meId ? btn('udms', FXL('tab_dms')) + btn('umgdms', FXL('tab_dms') + ' · Magaam') : ''}${isOwner() && uid !== meId && !u.is_owner ? btn('admin', FXL(u.is_admin ? 'unmake_admin' : 'make_admin'), u.is_admin ? 'soft' : 'green') : ''}`);
  const done = () => { w.remove(); dropData('adm:u:'); dropData('adm:stats'); toast(t('saved_ok')); render(); };
  const fail = (e) => toast(/admin_limit/.test(String(e && e.message)) ? FXL('admin_limit') : FXL('send_fail'));
  w.addEventListener('click', (e) => { const b = e.target.closest('[data-x]'); if (!b) return; const x = b.dataset.x;
    if (x === 'open') { w.remove(); go('person', { id: u.name }); }
    else if (x === 'udms') { w.remove(); go('operator', { k: 'udms', uid }); }
    else if (x === 'umgdms') { w.remove(); go('operator', { k: 'umg', uid }); }
    else if (x === 'verify') LV.setFlag(uid, { verified: !u.verified }).then(done).catch(fail);
    else if (x === 'ban') { if (u.banned || confirm(FXL('act_ban') + ': ' + u.name + '?')) LV.setFlag(uid, { banned: !u.banned }).then(done).catch(fail); }
    else if (x === 'admin') { if (confirm(FXL(u.is_admin ? 'unmake_admin' : 'make_admin') + ': ' + u.name + '?')) LV.setFlag(uid, { is_admin: !u.is_admin }).then(r => { if (!!r.is_admin === !!u.is_admin) return fail(); done(); }).catch(fail); }
    else if (x === 'warn') { w.remove(); const w2 = sheet(`<h3>${FXL('act_warn')}: ${esc(u.name)}</h3><div class="field"><textarea id="wtx" rows="4" placeholder="${FXL('warn_ph')}"></textarea></div><button class="btn primary full" id="wgo">${FXL('act_warn')}</button>`);
      w2.querySelector('#wgo').onclick = () => { const tx = w2.querySelector('#wtx').value.trim(); if (!tx) return; LV.warn(uid, tx, lang).then(() => { w2.remove(); toast(FXL('warn_sent')); liveSyncChats(true); }).catch(fail); }; }
  });
}
V.operator = (p) => { const r0 = operatorView(p); if (window.MG_APP && r0) r0.tabs = false; return r0; };
const operatorView = (p) => {
  if (!isAdmin()) return V.home();
  if (LV) {
    liveSyncChats(); const k = p.k || 'chats';
    const st = want('adm:stats', () => LV.stats());
    const stat = (n, label, act, v) => `<button class="opstat" ${act ? `data-act="${act}" data-v="${v}"` : 'data-act="noop"'}><b class="num">${n == null ? '…' : nf(n)}</b><small>${label}</small></button>`;
    const strip = `<div class="opstats">${stat(st && st.users, FXL('st_users') + ' Nakhlio', 'ufilt', 'all')}${stat(st && st.mg_users, FXL('st_mg_users'), 'ufilt', 'mg')}${stat(st && st.verify, FXL('tab_verify'), 'opk', 'verify')}${stat(st && st.new7, FXL('st_new7'), 'ufilt', 'new7')}${stat(st && st.reports, FXL('tab_reports'), 'opk', 'reports')}${stat(st && st.support, FXL('st_support'), 'opk', 'chats')}${stat(st && st.banned, FXL('st_banned'), 'ufilt', 'banned')}${stat(st && st.verified, FXL('st_verified'), 'ufilt', 'verified')}${stat(st && st.admins, FXL('st_admins') + ' / 5', 'ufilt', 'admins')}${(() => { want('adm:usage', () => LV.usage()); const mx = usageMax(); return `<button class="opstat" data-act="opuse"><b class="num ${mx >= 85 ? 'bad' : mx >= 60 ? 'mid' : ''}">${mx == null ? '…' : pctTxt(mx)}</b><small>${FXL('use_t')}</small></button>`; })()}</div>${p.use ? usageCard('op') : ''}`;
    const seg = `<div class="seg" style="margin:4px 0 14px">${['chats', 'reports', 'verify', 'users'].map(x => `<button class="${x === k || ((k === 'udms' || k === 'umg') && x === 'users') ? 'on' : ''}" data-act="opk" data-v="${x}">${FXL('tab_' + x)}${x === 'verify' && st && st.verify ? ` <span class="num">${st.verify}</span>` : ''}</button>`).join('')}</div>`;
    const uRow = (u) => `<button class="row-card" data-act="admuser" data-v="${u.id}">${liveAv(u.id)}<span class="grow"><span class="ttl" style="display:block">${esc(u.name || '…')}${u.verified ? ' ✓' : ''}</span><span class="sub" style="display:block">${u.is_owner ? FXL('owner_l') + ' · ' : u.is_admin ? FXL('adm') + ' · ' : ''}${u.banned ? `<b style="color:var(--rose)">${FXL('banned_l')}</b> · ` : ''}${u.gender === 'f' ? t('female') : t('male')} · ${new Date(u.created_at).toLocaleDateString(locale())}</span></span></button>`;
    let body = '';
    if (k === 'chats') { const ids = Object.keys(S.chats).filter(x => x.startsWith('A:')).sort((a, b) => S.chats[b].t - S.chats[a].t);
      body = ids.length ? `<div class="list one">${ids.map(id => { const c = S.chats[id]; const li = listingInfo(id); const last = c.msgs[c.msgs.length - 1];
        return `<button class="row-card" data-act="go" data-v="chat" data-id="${id}">${liveAv(c.user1)}<span class="grow"><span class="ttl" style="display:block">${esc(li.title)}</span><span class="sub" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${last ? esc(String(last.text).slice(0, 80)) : ''}</span></span><small class="num">${new Date(c.t).toLocaleDateString(locale())}</small></button>`; }).join('')}</div>` : emptyBlock(t('chats_empty'), 'chat').replace(t('nothing_d'), ''); }
    else if (k === 'users') { const f = p.f || 'all', q = p.q || '', n = p.n || 50;
      const res = want('adm:u:' + f + ':' + q + ':' + n, () => LV.searchUsers(q, f, n));
      const chips = `<div class="chips" style="margin-top:0">${['all', 'mg', 'new7', 'verified', 'admins', 'banned'].map(x => `<button class="chip ${x === f ? 'on' : ''}" data-act="ufilt" data-v="${x}">${x === 'all' ? 'Nakhlio' : x === 'mg' ? 'Magaam' : x === 'new7' ? FXL('st_new7') : x === 'admins' ? FXL('st_admins') : x === 'banned' ? FXL('st_banned') : FXL('st_verified')}</button>`).join('')}</div>`;
      const search = `<div class="crow" style="margin:6px 0 10px"><input id="usq" type="search" value="${esc(q)}" placeholder="${FXL('user_search')}" aria-label="${FXL('user_search')}" style="flex:1;min-width:0;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;background:var(--card)" onkeydown="if(event.key==='Enter'){event.preventDefault();this.nextElementSibling.click()}"><button class="btn sm primary" data-act="usearch">${FXL('find')}</button></div>`;
      body = search + chips + (res === undefined ? `<p class="note">…</p>` : !res ? `<p class="note">${FXL('send_fail')}</p>` : `<p class="note" style="margin:8px 0">${FXL('found')}: <b class="num">${nf(res.count)}</b>${res.count > res.rows.length ? ` · ${FXL('shown')} <span class="num">${nf(res.rows.length)}</span>` : ''}</p><div class="list one">${res.rows.map(uRow).join('')}</div>${res.count > res.rows.length ? `<button class="btn soft full" style="margin-top:12px" data-act="umore">${FXL('more')}</button>` : ''}`); }
    else if (k === 'verify') { const vr = want('adm:vf', () => LV.verifyList());
      body = vr === undefined ? `<p class="note">…</p>` : !vr || !vr.length ? `<p class="note">${FXL('vf_none')}</p>` : `<div class="list one">${vr.map(r => { const pr = LV.cached(r.user_id) || {}; const docU = want('adm:vfd:' + r.id, () => LV.verifyDoc(r.doc_path));
        return `<div class="card"><div style="display:flex;gap:10px;align-items:center"><button class="pbtn" data-act="admuser" data-v="${r.user_id}">${liveAv(r.user_id, 'lg')}</button><div style="flex:1;min-width:0"><b>${esc(pr.name || '…')}${pr.mg_name && pr.mg_name !== pr.name ? ` · ${esc(pr.mg_name)}` : ''}</b><div class="sub">${r.app === 'magaam' ? 'Magaam' : 'Nakhlio'} · ${new Date(r.created_at).toLocaleString(locale())}</div>${r.purpose ? `<div class="tag gold" style="margin-top:4px">${esc(XL('wants'))}: ${esc(r.purpose === 'services' ? XL('svc_title') : r.purpose === 'ads' ? t('s_ads') : t('s_' + r.purpose))}</div>` : ''}</div></div>
          <div class="vfcmp"><figure><span style="background-image:url(${esc(pr.photo_url || pr.mg_avatar || '')})"></span><figcaption>${FXL('vf_s1')}</figcaption></figure>${pr.mg_avatar && pr.mg_avatar !== pr.photo_url ? `<figure><span style="background-image:url(${esc(pr.mg_avatar)})"></span><figcaption>Magaam</figcaption></figure>` : ''}<div class="banner" style="font-size:12.5px;margin:8px 0">${ic('info')}<div>${FXL('vf_age_chk')}${r.byear ? ` · ${FXL('byear_l')}: <b class="num">${r.byear}</b>` : ` · <b>${FXL('vf_age_none')}</b>`}</div></div><figure class="doc">${docU ? `<a href="${esc(docU)}" target="_blank" rel="noopener"><span style="background-image:url(${esc(docU)})"></span></a>` : '<span></span>'}<figcaption>${FXL('vf_s2')}</figcaption></figure></div>
          <div style="display:flex;gap:8px;margin-top:10px"><button class="btn sm green" data-act="vfyes" data-v="${r.id}">${small('check')}${FXL('vf_approve')}</button><button class="btn sm soft" data-act="vfno" data-v="${r.id}">${FXL('vf_reject')}</button></div></div>`; }).join('')}</div>`; }
    else if (k === 'umg' && isOwner()) { const ds = want('adm:umg:' + p.uid, () => LV.mgUserChats(p.uid));
      body = `<h3 style="margin:0 0 10px">${esc(pname(p.uid))} · ${FXL('tab_dms')} · Magaam</h3>` + (ds === undefined ? `<p class="note">…</p>` : !ds || !ds.length ? `<p class="note">${FXL('no_dms')}</p>` : `<div class="list one">${ds.map(c => { const o = c.user1 === p.uid ? c.user2 : c.user1; return `<button class="row-card" data-act="admmgw" data-v="${c.id}">${liveAv(o)}<span class="grow"><span class="ttl" style="display:block">${esc(pname(p.uid))} ↔ ${esc(pname(o))}</span><span class="sub" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.last_body || '')}</span></span><small class="num">${new Date(c.last_at).toLocaleDateString(locale())}</small></button>`; }).join('')}</div>`); }
    else if (k === 'udms' && isOwner()) { const ds = want('adm:udms:' + p.uid, () => LV.userDms(p.uid));
      body = `<h3 style="margin:0 0 10px">${esc(pname(p.uid))} · ${FXL('tab_dms')}</h3>` + (ds === undefined ? `<p class="note">…</p>` : !ds || !ds.length ? `<p class="note">${FXL('no_dms')}</p>` : `<div class="list one">${ds.map(c => `<button class="row-card" data-act="oprep" data-v="${c.id}">${liveAv(c.user1 === p.uid ? c.user2 : c.user1)}<span class="grow"><span class="ttl" style="display:block">${esc(pname(c.user1))} ↔ ${esc(pname(c.user2))}</span><span class="sub" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.last ? esc(pname(c.last.sender)) + ': ' + esc(String(c.last.body).slice(0, 80)) : ''}</span></span><small class="num">${new Date(c.last_at).toLocaleDateString(locale())}</small></button>`).join('')}</div>`); }
    else { const reps = want('reports', () => LV.reports());
      const openBtn = (r) => { const tid = r.target_id;
        if (r.target_type === 'user') return `<button class="btn sm soft" data-act="admuser" data-v="${tid}">${t('open')}</button>`;
        if (r.target_type === 'message') return !isOwner() ? '' : r.place.startsWith('dm:') ? `<button class="btn sm soft" data-act="oprep" data-v="${r.place.slice(3)}">${FXL('open_chat')}</button>` : r.place.startsWith('mg:') ? `<button class="btn sm soft" data-act="admmgw" data-v="${r.place.slice(3)}">${FXL('open_chat')} · Magaam</button>` : '';
        if (tid.startsWith('item:')) return `<button class="btn sm soft" data-act="go" data-v="item" data-id="${tid.slice(5)}">${t('open')}</button>`;
        if (!tid.includes(':')) return `<button class="btn sm soft" data-act="mgpost" data-v="${tid}">${t('open')}</button>`;
        return ''; };
      const delBtn = (r) => r.target_type === 'user' ? '' : r.target_type === 'message' ? `<button class="btn sm soft" data-act="ldelmsg" data-v="${r.target_id}">${FXL('act_delete')}</button>` : r.target_id.includes(':') ? `<button class="btn sm soft" data-act="ldel" data-v="${r.target_id}">${FXL('act_delete')}</button>` : `<button class="btn sm soft" data-act="admdelpost" data-v="${r.target_id}">${FXL('act_delete')}</button>`;
      body = reps === undefined ? `<p class="note">…</p>` : !reps || !reps.length ? `<p class="note">${FXL('no_reports')}</p>` : `<div class="list one">${reps.map(r => { const au = r.target_type === 'user' ? r.target_id : r.target_author;
        return `<div class="card rep ${r.status}"><div class="sub" style="margin:0 0 6px">${new Date(r.created_at).toLocaleString(locale())} · ${FXL('reported_by')}: ${esc(pname(r.reporter))}</div>
        ${au ? `<b>${FXL('violator')}: ${esc(pname(au))}</b>` : ''}${r.place ? `<div class="sub">${esc(r.place.startsWith('dm:') || r.place.startsWith('mg:') ? FXL('in_dm') + (r.place.startsWith('mg:') ? ' · Magaam' : '') : r.place)}</div>` : ''}
        ${r.snapshot ? `<p style="margin:8px 0 0;padding:8px 10px;background:var(--sand);border-radius:10px;white-space:pre-wrap">${esc(r.snapshot)}</p>` : ''}${r.reason ? `<p style="margin:6px 0 0">${esc(r.reason)}</p>` : ''}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${openBtn(r)}${r.status === 'open' ? delBtn(r) : ''}${au && r.status === 'open' ? `<button class="btn sm soft" data-act="admuser" data-v="${au}">${FXL('act_ban')} / ${FXL('act_warn')}</button>` : ''}${r.status === 'open' ? `<button class="btn sm green" data-act="admdone" data-v="${r.id}">${FXL('act_done')}</button>` : `<span class="tag green">${FXL('act_done')}</span>`}</div></div>`; }).join('')}</div>`; }
    return { tabs: true, html: topbar(t('operator_panel')) + `<div class="wrap">${strip}${seg}${body}</div>` };
  }
  const ids = Object.keys(S.chats).filter(id => !id.startsWith('U:'));
  const st = ['new', 'work', 'view', 'done'];
  return { tabs: true, html: topbar(t('operator_panel')) + `<div class="wrap"><p class="note" style="margin-top:0">${t('operator_panel_d')}</p>${ids.length ? `<div class="list">${ids.map(id => { const li = listingInfo(id); const s = S.req[id] || 'new'; const c = S.chats[id]; return `<div class="card"><div style="display:flex;gap:10px;align-items:center">${li.svc ? svcThumb(li.svc, 'width:52px;height:52px;border-radius:12px') : `<img loading="lazy" decoding="async" src="${img(li.photo)}" alt="" style="width:52px;height:52px;border-radius:12px;object-fit:cover">`}<div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(li.title)}</b><span class="note num">${id}</span></div><button class="status st-${s}" data-act="status" data-v="${id}">${t('req_status_' + s)}</button></div>
    <div class="kv" style="margin-top:12px;box-shadow:none;border:1px solid var(--line)"><div><span>${t('client')}</span><b>${t('guest')} · ${esc((LANGS.find(l => l.code === (c.lang || lang)) || {}).name)}</b></div><div><span>${t('source')}</span><b>${esc(li.agency)}</b></div><div><span>${t('chats_title')}</span><b class="num">${nf(c.msgs.length)}</b></div></div>
    <button class="btn sm soft" style="margin-top:10px" data-act="go" data-v="chat" data-id="${id}">${ic('chat')}${t('open')}</button></div>`; }).join('')}</div>` : emptyBlock(t('chats_empty'), 'chat').replace(t('nothing_d'), '')}</div>` };
};

/* ---------- sheets ---------- */
function sheet(html) {
  const host = document.querySelector('.app') || document.body;
  const w = document.createElement('div'); w.className = 'sheet-wrap'; w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  w.addEventListener('click', e => { if (e.target === w || e.target.closest('[data-close]')) w.remove(); });
  host.appendChild(w); return w;
}
function rulesSheet() {
  const w = sheet(`<h3>${t('rules_title')}</h3><p style="line-height:1.6;margin:8px 0 10px">${t('rules_text')}</p>${LV ? `<p class="note" style="line-height:1.5;margin:0 0 16px">${FXL('mod_note')}</p>` : ''}<button class="btn green full" data-close>${t('understood')}</button>`);
  w.querySelector('[data-close]').addEventListener('click', () => { S.rulesOk = true; save(); });
}

function authSheet() {
  const w = sheet(`<div style="width:64px;margin:4px 0 12px">${logo()}</div><h3>${t('auth_t')}</h3><p style="line-height:1.55;margin:6px 0 16px;color:var(--ink-2)">${t('auth_d')}</p>
    <button class="btn primary full" data-startreg>${ic('user')}${t('create_profile')}</button><button class="btn soft full" style="margin-top:10px" data-close>${t('later')}</button>`);
  w.querySelector('[data-startreg]').addEventListener('click', () => { w.remove(); gateReg(); });
}
const AUTH = ['support', 'lstnew', 'sorder', 'write', 'dm', 'reply', 'comment', 'csend', 'postad', 'postparcel', 'compose', 'going', 'helped', 'rreply', 'verify', 'report', 'reportuser', 'toastdemo'];
const guestLock = (title, txt0) => ({ tabs: true, html: topbar(title, { noBack: stack.length < 2 }) + `<div class="wrap"><div class="empty">${emptyIllus('lock')}<b>${title}</b><p style="margin:6px auto 18px;max-width:34ch">${txt0}</p><button class="btn primary" data-act="startreg">${ic('user')}${t('create_profile')}</button></div></div>` });
/* ---------- events ---------- */
let usqT = 0;
root.addEventListener('input', (e) => { if (e.target.id !== 'usq') return; clearTimeout(usqT); const v = e.target.value; usqT = setTimeout(() => { const c = cur(); if (c.v !== 'operator') return; c.q = v.trim(); c.n = 50; render(); const el = document.getElementById('usq'); if (el) { el.focus(); try { el.setSelectionRange(el.value.length, el.value.length); } catch (x) {} } }, 350); });
root.addEventListener('click', (e) => {
  window.__lastTarget = e.target;
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, v = el.dataset.v, id = el.dataset.id;
  if (!S.me && AUTH.includes(a)) { e.preventDefault(); return authSheet(); }
  if (window.MGACT && MGACT(a, v, el)) return;
  switch (a) {
    case 'startreg': gateReg(); break;
    case 'go': go(v, id ? { id } : {}); break;
    case 'homesec': S.homeSec = v; render(); break;
    case 'pmenu': if (!S.me) { tab('profile'); break; } { const w = sheet(`<div class="pmenu"><div class="pmhead">${avatar('@me', 'lg')}<span><b>${esc(S.me.name || '')}</b><small dir="ltr">${esc([S.me.phone, S.me.email].filter(Boolean)[0] || '')}</small></span></div><button class="btn full" data-pm="me">${ic('user')}${L(P78.menu_me)}</button><button class="btn full pmout" data-act="logout">${ic('back', 'flip')}${L(P78.out)}</button></div>`); w.addEventListener('click', (e) => { const b = e.target.closest('[data-pm]'); if (!b) return; w.remove(); tab('profile'); }); } break;
    case 'docedit': docSheet(v); break;
    case 'opk': cur().k = v; render(); break;
    case 'admuser': admUserSheet(v); break;
    case 'admop': go('operator', { k: v }); break;
    case 'opuse': cur().use = !cur().use; render(); break;
    case 'admusers': go('operator', { k: 'users', f: v || 'all' }); break;
    case 'notifset': notifSheet(); break;
    case 'setpw': if (LV) pwSheet(); break;
    case 'filtsheet': filtSheet(v); break;
    case 'trorig': ORIG[v] = !ORIG[v]; render(); break;
    case 'vfopen': verifySheet(v === 'mg'); break;
    case 'vfyes': case 'vfno': { const reqs = (DATA['adm:vf'] || {}).v || []; const rq = reqs.find(x => String(x.id) === v); if (!rq) break; const yes = a === 'vfyes';
      const note = yes ? '' : prompt(FXL('vf_reason')); if (!yes && note === null) break;
      LV.verifyDecide(rq, yes, note || '').then(() => LV.warn(rq.user_id, yes ? FXL('vf_ok_msg') : FXL('vf_no_msg') + (note ? ' ' + note : ''), lang)).then(() => { toast(t('saved_ok')); dropData('adm:'); render(); }).catch(e => { console.warn(e); toast(/under_18/.test(String(e && (e.message || e))) ? FXL('vf_age_chk') : FXL('send_fail')); }); break; }
    case 'admmgw': LV.mgChatById(v).then(c => { if (!c) return toast(FXL('send_fail')); return LV.prof([c.user1, c.user2]).then(() => go('mgchat', { id: c.id, u: c.user1, w: c.user2 })); }).catch(() => toast(FXL('send_fail'))); break;
    case 'ldelmsg': if (confirm(FXL('act_delete') + '?')) LV.deleteMessage(v).then(() => { toast(FXL('act_delete') + ' ✓'); }).catch(() => toast(FXL('send_fail'))); break;
    case 'admdone': LV.closeReport(v).then(() => { dropData('reports'); dropData('adm:stats'); render(); }); break;
    case 'admdelpost': if (confirm(FXL('act_delete') + '?')) LV.deletePost(v).then(() => { toast(FXL('act_delete') + ' ✓'); dropData(); render(); }).catch(e => toast(FXL('send_fail'))); break;
    case 'accedit': accSheet(v); break;
    case 'godocs': tab('profile'); setTimeout(() => { const el = document.getElementById('docs'); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 120); break;
    case 'back': back(); break;
    case 'tab': tab(v); break;
    case 'term': cur().term = v; render(); break;
    case 'svcc': cur().c = v; render(); break;
    case 'adf': { const [fk, fv] = v.split(':'); cur()[fk] = fv; render(); break; }
    case 'sharesite': { const url = 'https://verghethorn.com/nakhlio/', text = XL('share_site_text'); const copy = () => (navigator.clipboard ? navigator.clipboard.writeText(text + ' ' + url) : Promise.reject()).then(() => toast(XL('copied'))).catch(() => {});
      if (navigator.share) navigator.share({ title: 'Nakhlio', text, url }).catch(e => { if (e && e.name === 'NotAllowedError') copy(); }); else copy(); break; }
    case 'lstnew': if (v === 'ads') adsNew(id); else needVerified(() => lstSheet(v, id), v); break;
    case 'lstdel': { if (!confirm(XL('del_q'))) break; LV.delItem(v).then(() => { toast(FXL('act_delete') + ' ✓'); dropData('c:items'); back(); }).catch(() => toast(FXL('send_fail'))); break; }
    case 'kind': cur().kind = v; render(); break;
    case 'filter': cur().f = v; render(); break;
    case 'pk': cur().k = v; render(); break;
    case 'c': cur().c = v; render(); break;
    case 'dm': openDM(v); break;
    case 'smpldm': toast(XL('smpl_dm')); break;
    case 'gnav': { const tr = el.closest('.gallery').querySelector('.track'); const rtl = getComputedStyle(tr).direction === 'rtl'; tr.scrollBy({ left: (rtl ? -1 : 1) * Number(v) * tr.clientWidth, behavior: 'smooth' }); break; }
    case 'mgprof': window.MGACT && window.MGACT('mgp', v, el); break;
    case 'support': openSupport(); break;
    case 'sorder': orderSheet(v); break;
    case 'profile': if (v === '@me') tab('profile'); else go('person', { id: v }); break;
    case 'reportuser': toast(t('reported')); break;
    case 'logout': if (!confirm(L(P78.out_q))) break; if (LV) { LV.signOut().finally(() => { delete S.me; delete S.faceidCred; for (const k of Object.keys(S.chats)) delete S.chats[k]; save(); stack = [{ v: 'home' }]; boot(); }); break; } delete S.me; save(); stack = [{ v: 'home' }]; boot(); break;
    case 'reply': replyTo[el.dataset.k] = v; openC[el.dataset.k] = true; render(); focusBox(el.dataset.k); break;
    case 'unreply': replyTo[el.dataset.k] = null; render(); break;
    case 'comment': openC[el.dataset.k] = !openC[el.dataset.k]; render(); if (openC[el.dataset.k]) focusBox(el.dataset.k); break;
    case 'csend': if (LV) { const k = el.dataset.k; const ta = root.querySelector(`textarea[data-ck="${k}"]`); const tx = ta && ta.value.trim(); if (!tx) { ta && ta.focus(); break; }
      const target = k.startsWith('c:') ? 'item:' + k.slice(2) : k.startsWith('f:') ? 'forum:' + k.slice(2) : k.startsWith('e:') ? 'event:' + k.slice(2) : null;
      if (!target) break; LV.addComment(target, tx, lang, replyTo[k], isAdmin()).then(() => { replyTo[k] = null; dropData('c:'); render(); }).catch(e => toast(FXL('send_fail'))); ta.value = ''; break; }
    case 'csend_local': { const k = el.dataset.k; const ta = root.querySelector(`textarea[data-ck="${k}"]`); const tx = ta && ta.value.trim(); if (!tx) { ta && ta.focus(); break; } S.cm[k] = (S.cm[k] || []).concat({ who: '@me', text: tx, to: replyTo[k] || undefined, date: new Date().toISOString().slice(0, 7) }); replyTo[k] = null; save(); render(); break; }
    case 'rreply': cur().replyTo = v; render(); setTimeout(() => { const m = document.getElementById('msg'); if (m) m.focus(); }, 30); break;
    case 'rclear': cur().replyTo = null; render(); break;
    case 'spk': cur().k = v; render(); break;
    case 'save': e.stopPropagation(); S.saved = isSaved(v) ? S.saved.filter(x => x !== v) : S.saved.concat(v); save(); render(); break;
    case 'write': openChat(v); break;
    case 'writead': openChat(v); break;
    case 'writeitem': if (!S.chats[v]) S.chats[v] = { msgs: [], meta: { title: el.dataset.t } }; openChat(v); break;
    case 'openlisting': if (v.startsWith('SV-')) go('services'); else if (HOUSING.some(h => h.id === v)) go('house', { id: v }); else if (TRANSPORT.some(x => x.id === v)) go('vehicle', { id: v }); break;
    case 'orig': { const c = S.chats[cur().id]; c.msgs[+v].showOrig = !c.msgs[+v].showOrig; save(); render(); break; }
    case 'setlang': lang = v; S.lang = v; save(); if (LV && S.me && S.me.live) LV.updateProfile({ ui_lang: v }).catch(() => {}); setDoc(); if (cur().v === 'lang' && stack.length > 1) stack.pop(); boot(); break;
    case 'gatelang': stack.push({ v: 'lang' }); gateLang(true); break;
    case 'gateback': stack.pop(); boot(); break;
    case 'rules': rulesSheet(); break;
    case 'helped': S.helped[v] = !S.helped[v]; save(); render(); break;
    case 'report': S.reported[v] = true; save(); toast(t('reported')); render(); break;
    case 'compose': composeSheet(v, id); break;
    case 'going': if (LV) { const e = allEvents().find(x => x.id === v); if (!e) break; e.mineG = !e.mineG; render(); LV.going(v, e.mineG).then(() => dropData('c:sp:')).catch(er => toast(FXL('send_fail'))); break; } S.going[v] = !S.going[v]; save(); render(); break;
    case 'lhelp': { const on = el.dataset.on !== '1'; LV.setHelpful(v, on).then(() => { dropData('c:forum'); dropData('bdg:'); render(); }).catch(er => toast(FXL('send_fail'))); break; }
    case 'lrep': { const box = el.closest('.bubble,.card,.post,.cmt'); const snap = box ? box.innerText.replace(/\s+/g, ' ').trim().slice(0, 500) : ''; const place = (document.querySelector('.topbar h1') || {}).innerText || ''; LV.report('post', v, '', { snapshot: snap, target_author: el.dataset.a || null, place: place.slice(0, 120) }).then(() => toast(t('reported'))).catch(er => toast(FXL('send_fail'))); break; }
    case 'lrepm': { const c = S.chats[cur().id] || {}; const m = c.msgs && c.msgs.find(x => String(x.mid) === v); LV.report('message', v, '', { snapshot: m ? String(m.text).slice(0, 500) : '', target_author: m ? m.who : null, place: 'dm:' + (c.cid || '') }).then(() => toast(t('reported'))).catch(er => toast(FXL('send_fail'))); break; }
    case 'admmode': S.adminMode = !S.adminMode; save(); dropData('mg:'); window.__admWait = 0; if (!S.adminMode) setTimeout(admWaitPoll, 500); toast(S.adminMode ? FXL('adm_badge') : t('saved_ok')); if (window.MG_APP || String(cur().v).startsWith('mg')) render(); else tab('profile'); break;
    case 'udms': go('operator', { k: 'udms', uid: v }); break;
    case 'oprep': { const cid = v; LV.chat(cid).then(c => { if (!c) return toast(FXL('send_fail')); const key = 'O:' + c.id; S.chats[key] = { live: true, cid: c.id, kind: c.kind, user1: c.user1, user2: c.user2, t: Date.now(), msgs: [], watch: true }; LV.prof([c.user1, c.user2]).then(() => go('chat', { id: key })); }); break; }
    case 'umore': cur().n = (cur().n || 50) + 50; render(); break;
    case 'ufilt': cur().k = 'users'; cur().f = v; cur().n = 50; render(); break;
    case 'srq': { if (stack[stack.length - 1].v === 'explore') { cur().q = v; render(); } else go('explore', { q: v }); break; }
    case 'usearch': { const inp = document.querySelector('#usq'); cur().q = inp ? inp.value.trim() : ''; cur().n = 50; render(); break; }
    case 'lrep_old': LV.report('post', v).then(() => toast(t('reported'))).catch(er => toast(FXL('send_fail'))); break;
    case 'ldel': { if (!confirm(FXL('act_delete') + '?')) break; const [ty, id2] = [v.slice(0, v.indexOf(':')), v.slice(v.indexOf(':') + 1)];
      const fn = { item: LV.delItem, forum: LV.delForum, room: LV.delRoomMsg, event: LV.delEvent, cm: LV.delComment2 }[ty]; if (!fn) break;
      fn(ty === 'room' || ty === 'cm' ? +id2 : id2).then(() => { toast(FXL('act_delete') + ' ✓'); dropData('c:'); if (ty === 'item' && cur().v === 'item') back(); else render(); }).catch(er => toast(FXL('send_fail'))); break; }
    case 'levent': eventSheet(v); break;
    case 'oath': S.pledge[v] = true; save(); render(true); break;
    case 'postad': if (LV) adsNew(); else adSheet(); break;
    case 'postparcel': parcelSheet(); break;
    case 'status': { const st = ['new', 'work', 'view', 'done']; S.req[v] = st[(st.indexOf(S.req[v] || 'new') + 1) % 4]; save(); render(); break; }
    case 'reset': try { localStorage.removeItem(KEY); } catch (er) {} location.reload(); break;
    case 'toastdemo': toast(t('published')); break;
    case 'deskdemo': S.desk = true; save(); boot(); break;
    case 'demoskip': S.demoSkip = true; save(); boot(); break;
    case 'webok': S.webOk = true; save(); boot(); break;
    case 'copylink': try { navigator.clipboard.writeText(location.href).then(() => toast(t('copied'))).catch(() => toast(location.href)); } catch (er) { toast(location.href); } break;
    case 'install':
      if (bip) { bip.prompt(); bip.userChoice.then(r => { if (r.outcome === 'accepted') { S.installed = true; save(); } bip = null; }); }
      else toast(t('install_menu'));
      break;
  }
});
root.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.target.id === 'q' || e.target.id === 'q2')) { const q = e.target.value; if (e.target.id === 'q') go('explore', { q }); else { cur().q = q; render(); } }
});

function focusBox(k) { setTimeout(() => { const ta = root.querySelector(`textarea[data-ck="${k}"]`); if (ta) { ta.focus(); ta.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }, 40); }
function openSupport() {
  if (!LV || !S.me || !LV.user) return authSheet();
  if (!(LV.profile && LV.profile.mg_on)) { S.mgPending = { support: 1 }; save(); toast(XL('mg_need')); return go('mgchats'); }
  LV.supportChat('').then(c => { S.chats.support = Object.assign(S.chats.support && S.chats.support.live ? S.chats.support : { msgs: [] }, { live: true, cid: c.id, kind: 'support', topic: '', t: Date.now() }); save(); go('chat', { id: 'support', draft: '' }); loadChat('support'); }).catch(e => { console.warn(e); toast(FXL('send_fail')); });
}
function openDM(name) {
  if (!name || name === '@me') return;
  if (LV) { const pr0 = LV.byName(name); if (!pr0) return toast(FXL('send_fail'));
    const it0 = cur().v === 'item' ? findItem(cur().id) : cur().v === 'lst' ? lstFind(cur().id) : null;
    const ref0 = it0 ? { k: cur().v, id: cur().id, t: txt(it0.title), p: cur().v === 'lst' ? lstPrice(it0) : txt(it0.price || ''), ph: ((p0) => p0 ? new URL(img(p0), location.href).href : '')((it0.photos && it0.photos[0]) || it0.photo) } : null;
    return window.MGACT('mgwrite', pr0.id, { dataset: { draft: it0 ? XL('about_listing').replace('{t}', txt(it0.title)) : '', ref: ref0 ? JSON.stringify(ref0) : '' } }); }
  if (LV) { const pr = LV.byName(name); if (!pr) return toast(MG_T ? L(MG_T.dm_lock) : t('dm'));
    const it = cur().v === 'item' ? findItem(cur().id) : cur().v === 'lst' ? lstFind(cur().id) : null; const fail = (e) => { console.warn(e); toast(FXL('send_fail')); };
    const open = (c) => { const key = 'D:' + pr.id; S.chats[key] = Object.assign(S.chats[key] || { msgs: [] }, { live: true, cid: c.id, kind: 'dm', t: Date.now() }); save(); go('chat', { id: key, draft: it ? txt(it.title) + ' — ' : '' }); };
    if (it && it.live && it.seller.uid === pr.id) { LV.itemChat(it.id, pr.id).then(open).catch(fail); return; }
    LV.dmChat(pr.id).then(open).catch(fail); return; }
  const id = 'U:' + name;
  if (!S.chats[id]) S.chats[id] = { msgs: [], person: name };
  S.chats[id].t = S.chats[id].t || Date.now(); save();
  go('chat', { id, draft: '' });
}
function openChat(id) {
  if (LV && S.me) { LV.supportChat(id).then(c => { S.chats[id] = Object.assign(S.chats[id] && S.chats[id].live ? S.chats[id] : { msgs: [] }, { live: true, cid: c.id, kind: 'support', topic: id, t: Date.now() }); save(); go('chat', { id, draft: S.chats[id].msgs.length ? '' : t('chat_intro') + ' ' + id + '.' }); }).catch(e => { toast(FXL('send_fail')); console.warn(e); }); return; }
  if (!S.chats[id]) S.chats[id] = { msgs: [] };
  S.chats[id].lang = lang; S.chats[id].t = S.chats[id].t || Date.now(); save();
  go('chat', { id, draft: S.chats[id].msgs.length ? '' : t('chat_intro') + ' ' + id + '.' });
}
function sendChat(text, num) {
  const id = cur().id; const c = S.chats[id]; if (!text.trim() && !num) return;
  if (c && c.live) { const tx = text.trim(); c.msgs.push({ from: 'me', text: tx }); c.t = Date.now(); save(); render(); setTimeout(scrollEnd, 30); LV.send(c.cid, tx, lang).catch(e => { toast(FXL('send_fail')); console.warn(e); }); return; }
  c.msgs.push({ from: 'me', text: num ? t('share_number') + ': +966 5•• ••• ••' : text.trim(), num: !!num }); c.t = Date.now(); save(); render();
  const nOp = c.msgs.filter(m => m.from === 'op').length;
  if (num || nOp > 1) return;
  setTimeout(() => { const ty = document.getElementById('typing'); if (ty) { ty.innerHTML = '<div class="bubble op typing"><i></i><i></i><i></i></div>'; scrollEnd(); } }, 500);
  setTimeout(() => { c.msgs.push({ from: 'op', text: id.startsWith('U:') ? PERSON_REPLY : nOp === 0 ? OP_REPLY : OP_REPLY_2 }); c.t = Date.now(); save(); if (cur().v === 'chat' && cur().id === id) render(); }, 2200);
}
function adSheetLive() {
  let photo = null;
  const w = sheet(`<h3>${t('ad_post')}</h3><p class="note">${ST('free_ads')}</p>
    <div class="field"><label for="adcat">${t('category')}</label><select id="adcat">${Object.keys(ADCATS).map(k => `<option value="${k}">${esc(L(ADCATS[k]))}</option>`).join('')}</select></div>
    <div class="field"><label for="adt">${t('title_f')}</label><input id="adt" maxlength="120"></div>
    <div class="field"><label for="adp">${t('price_from')}, ${t('sar')}</label><input id="adp" inputmode="numeric" placeholder="300"></div>
    <div class="field"><label for="add">${t('description')}</label><textarea id="add" rows="3" maxlength="2000"></textarea></div>
    <div class="field"><label>${t('photo')}</label><label class="mgpick" style="height:140px"><input type="file" id="adf" accept="image/*" hidden><span id="adprev">${ic('camera')}<b>${t('add_photo')}</b></span></label></div>
    <div class="field"><label for="adds">${t('district_l')}</label><select id="adds">${distKeys().map(k => `<option value="${k}" ${k === (S.me.dist || 'central') ? 'selected' : ''}>${esc(loc(k))}</option>`).join('')}</select></div>
    <button class="btn green full" style="margin-top:16px" id="adgo">${t('publish')}</button>`);
  w.querySelector('#adf').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; photo = await resizeImg(f); w.querySelector('#adprev').innerHTML = `<img loading="lazy" decoding="async" src="${photo}" alt="" style="width:100%;height:140px;object-fit:cover">`; };
  w.querySelector('#adgo').addEventListener('click', async (ev) => {
    const ti = w.querySelector('#adt').value.trim(); if (!ti) { fieldBad(w, w.querySelector('#adt'), XL('err_title')); return; }
    const b = ev.currentTarget; b.disabled = true;
    try { const photos = photo ? [await LV.upload(photo, 'ad')] : []; const pr = w.querySelector('#adp').value.trim(); const cat = w.querySelector('#adcat').value;
      await LV.addItem({ kind: 'ad', cat, title: ti, price: cat === 'free' ? '0 SAR' : pr ? pr + ' SAR' : '', descr: w.querySelector('#add').value.trim(), photos, dist: w.querySelector('#adds').value, lang });
      w.remove(); toast(t('published')); dropData('c:items'); if (cur().v !== 'ads') go('ads'); else render();
    } catch (e) { console.warn(e); b.disabled = false; if (/verify_required/.test(String(e && (e.message || e)))) { w.remove(); needVerified(() => {}); } else toast(FXL('send_fail')); }
  });
}
function parcelSheetLive() {
  let kind = 'flying';
  const w = sheet(`<h3>${t('post_parcel')}</h3>
    <div class="seg" style="margin-top:10px"><button class="on" type="button" data-k="flying">${t('flying')}</button><button type="button" data-k="need">${t('need_send')}</button></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="field"><label for="pf">${t('from_to').split(' ')[0]} →</label><input id="pf" value="Medina"></div><div class="field"><label for="pt">→</label><input id="pt" placeholder="Istanbul"></div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="field"><label for="pr2">${t('date')}</label><input id="pr2" type="date"></div><div class="field"><label for="pr3">${t('weight')}, ${t('kg')}</label><input id="pr3" inputmode="decimal" placeholder="3"></div></div>
    <div class="field"><label for="pdx">${t('description')}</label><textarea id="pdx" rows="2"></textarea></div>
    <div class="banner rose" style="margin-top:14px;font-size:12.5px">${ic('shield')}<div>${t('parcel_rules')}</div></div>
    <label class="check"><input type="checkbox" id="pagree"><span>${t('agree_rules')}</span></label>
    <button class="btn green full" style="margin-top:14px" id="pgo" disabled>${t('publish')}</button>`);
  const segs = w.querySelectorAll('.seg button'); segs.forEach(b => b.addEventListener('click', () => { kind = b.dataset.k; segs.forEach(x => x.classList.toggle('on', x === b)); }));
  const ag = w.querySelector('#pagree'), btn = w.querySelector('#pgo'); ag.addEventListener('change', () => { btn.disabled = !ag.checked; });
  btn.addEventListener('click', () => { const to = w.querySelector('#pt').value.trim(); if (!to) { fieldBad(w, w.querySelector('#pt'), XL('err_req')); return; }
    const pr0 = LV.profile || {}; if (kind === 'flying' && !(pr0.verified || pr0.is_admin || pr0.is_owner)) { w.remove(); needVerified(() => {}, 'parcels'); return; } btn.disabled = true;
    LV.addItem({ kind: 'parcel', cat: kind, route_from: w.querySelector('#pf').value.trim() || 'Medina', route_to: to, pdate: w.querySelector('#pr2').value || null, kg: parseFloat(w.querySelector('#pr3').value) || null, descr: w.querySelector('#pdx').value.trim(), lang })
      .then(() => { w.remove(); toast(t('published')); dropData('c:items'); if (cur().v !== 'parcels') go('parcels'); else render(); }).catch(e => { btn.disabled = false; if (/verify_required/.test(String(e && (e.message || e)))) { w.remove(); needVerified(() => {}); } else toast(FXL('send_fail')); }); });
}
const scrollEnd = () => window.scrollTo(0, document.body.scrollHeight);

function composeSheet(kind, topic) {
  const w = sheet(`<h3>${kind === 'q' ? t('ask_q') : t('share_exp')}</h3><p class="note">${t('t_' + topic) !== 't_' + topic ? t('t_' + topic) : t('s_family')}</p>
    <div class="field"><textarea id="ctext" rows="5" placeholder="${kind === 'q' ? t('composer_q_ph') : t('composer_e_ph')}"></textarea></div>
    <div class="banner" style="margin-top:12px;font-size:12.5px">${ic('info')}<div>${t('room_rule')}</div></div>
    <button class="btn green full" style="margin-top:14px" id="cpub">${t('publish')}</button>`);
  w.querySelector('#cpub').addEventListener('click', () => {
    const txt = w.querySelector('#ctext').value.trim(); if (!txt) { fieldBad(w, w.querySelector('#ctext'), XL('err_req')); return; }
    if (LV) { LV.forumPost(topic, kind === 'q' ? 'q' : 'e', txt, lang).then(() => { w.remove(); toast(t('published')); dropData('c:forum'); render(); }).catch(e => toast(FXL('send_fail'))); return; }
    S.posts[topic] = [{ q: kind === 'q', who: '@me', date: new Date().toISOString().slice(0, 7), text: txt, helped: 0 }].concat(S.posts[topic] || []);
    save(); w.remove(); toast(t('published')); render();
  });
}
function adSheet() {
  if (LV) return adSheetLive();
  const w = sheet(`<h3>${t('ad_post')}</h3><p class="note">${ST('free_ads')}</p>
    <div class="field"><label for="adcat">${t('category')}</label><select id="adcat">${Object.keys(ADCATS).map(k => `<option value="${k}">${esc(L(ADCATS[k]))}</option>`).join('')}</select></div>
    <div class="field"><label for="adt">${t('title_f')}</label><input id="adt" placeholder="${lang === 'ru' ? 'Например: Стиральная машина, 2 года' : lang === 'ar' ? 'مثال: غسالة، عمرها سنتان' : 'e.g. Washing machine, 2 years old'}"></div>
    <div class="field"><label for="adp">${t('price_from')}, ${t('sar')}</label><input id="adp" inputmode="numeric" placeholder="300"></div>
    <div class="field"><label>${t('photo')}</label><button class="btn line full" type="button">${ic('camera')}${t('add_photo')}</button></div>
    <label class="opt"><input type="checkbox" id="adb"><span><b>${ic('up').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-2px"')} ${t('boost')}</b><small>7 ${t('days_left').split(' ')[0]}</small></span><span class="pr num">10 ${t('sar')} · ${t('demo_pay')}</span></label>
    <label class="opt"><input type="checkbox" id="adh"><span><b>${ic('palette').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-2px"')} ${t('highlight')}</b></span><span class="pr num">5 ${t('sar')} · ${t('demo_pay')}</span></label>
    <button class="btn green full" style="margin-top:16px" id="adgo">${t('publish')}</button>`);
  w.querySelector('#adgo').addEventListener('click', () => {
    const ti = w.querySelector('#adt').value.trim(); if (!ti) { fieldBad(w, w.querySelector('#adt'), XL('err_title')); return; }
    const pr = w.querySelector('#adp').value.trim();
    const cat = w.querySelector('#adcat').value;
    S.myAds = [{ id: 'A-' + (800 + (S.myAds || []).length), cat, title: ti, price: pr ? pr + ' ' + t('sar') : '—', seller: { name: '@me', langs: (LANGS.find(l => l.code === lang) || {}).latin, since: '2026', rating: 5, dist: 'central' }, photos: ['liv2'], desc: '', comments: [], mine: true, boosted: w.querySelector('#adb').checked || w.querySelector('#adh').checked }].concat(S.myAds || []);
    save(); w.remove(); toast(t('published')); if (cur().v !== 'ads') go('ads'); else render();
  });
}
function parcelSheet() {
  if (LV) return parcelSheetLive();
  const w = sheet(`<h3>${t('post_parcel')}</h3>
    <div class="seg" style="margin-top:10px"><button class="on" type="button">${t('flying')}</button><button type="button">${t('need_send')}</button></div>
    <div class="field"><label for="pr1">${t('from_to')}</label><input id="pr1" placeholder="${lang === 'ru' ? 'Медина → Казань' : lang === 'ar' ? 'المدينة ← القاهرة' : 'Medina → Istanbul'}"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="field"><label for="pr2">${t('date')}</label><input id="pr2" type="date"></div><div class="field"><label for="pr3">${t('weight')}, ${t('kg')}</label><input id="pr3" inputmode="decimal" placeholder="3"></div></div>
    <div class="banner rose" style="margin-top:14px;font-size:12.5px">${ic('shield')}<div>${t('parcel_rules')}</div></div>
    <label class="check"><input type="checkbox" id="pagree"><span>${t('agree_rules')}</span></label>
    <button class="btn green full" style="margin-top:14px" id="pgo" disabled>${t('publish')}</button>`);
  const segs = w.querySelectorAll('.seg button'); segs.forEach(b => b.addEventListener('click', () => { segs.forEach(x => x.classList.remove('on')); b.classList.add('on'); }));
  const ag = w.querySelector('#pagree'), btn = w.querySelector('#pgo');
  ag.addEventListener('change', () => { btn.disabled = !ag.checked; });
  btn.addEventListener('click', () => { w.remove(); toast(t('published')); });
}

/* ---------- render ---------- */
let prayerTimer = null;
let lastNavKey = '';
function render(scrollTop) {
  setDoc();
  const c = cur(); const fn = V[c.v] || V.home; const r = fn(c);
  if (isAdmin() && r && r.html) r.html = r.html.replace(/<button[^>]*data-act="(?:compose|levent|lstnew|postad|postparcel)"[^>]*>[\s\S]*?<\/button>/g, '');
  const rootTabs = ['home', 'explore', 'chats', 'saved', 'profile'];
  const tabsHtml = r.tabs ? `<nav class="tabbar">${[['home', 'home'], ['explore', 'grid'], ['chats', 'chat'], ['saved', 'heart'], ['profile', 'user']].map(([v, i]) => { const on = stack[0].v === v; const n = v === 'chats' ? (LV && window.__mgUnreadChats ? window.__mgUnreadChats() : Object.keys(S.chats).length) : v === 'profile' ? admWaitN() : 0; return `<button class="tab ${on ? 'on' : ''}" data-act="tab" data-v="${v}">${v === 'chats' && LV && window.mgLogo ? mgLogo('tabmg') : v === 'profile' && S.me && !isAdmin() ? meTab(on) : ic(v === 'profile' && isAdmin() ? 'shield' : i)}${v === 'profile' && isAdmin() ? FXL('adm_short') : v === 'chats' && LV ? 'Magaam' : v === 'profile' && S.me ? esc(meFirst() || t('tab_profile')) : t('tab_' + v)}${n ? `<span class="dot num">${nf(n)}</span>` : ''}</button>`; }).join('')}</nav>` : '';
  const cta = r.cta ? `<div class="cta-bar">${r.cta}</div>` : '';
  const rchip = r.composer === 'room' && c.replyTo ? `<div class="rchip">${t('reply_to')} <b>${esc(c.replyTo)}</b><button data-act="rclear" aria-label="${t('close')}">${small('x')}</button></div>` : '';
  const comp = r.composer ? `<div class="composer">${rchip}${r.composer === 'chat' && !(S.chats[c.id] && S.chats[c.id].live) ? `<button class="share" data-act="sharenum" aria-label="${t('share_number')}" title="${t('share_number')}">${ic('phone')}</button>` : ''}<textarea id="msg" rows="1" placeholder="${r.composer === 'room' ? t('write_room') : t('type_msg')}" aria-label="${t('type_msg')}">${esc(c.draft || '')}</textarea><button class="send" id="sendBtn" aria-label="send">${ic('send', 'flip')}</button></div>` : '';
  const scroller = document.querySelector('.scroller');
  const keep = !scrollTop && scroller ? window.scrollY : 0;
  const dsk = document.body.classList.contains('dsk');
  const html = r.raw && r.html.trim().startsWith('<div class="gallery') || r.html.trim().startsWith('<div class="item-head') ? `<div class="detail">${r.html}</div>` : r.html;
  const dnav = dsk ? `<header class="dnav"><div class="dnav-in"><button class="brand" data-act="tab" data-v="home" style="color:var(--palm)">${logo()}Nakhlio</button><nav>${[['home', 'home'], ['explore', 'grid'], ['chats', 'chat'], ['saved', 'heart'], ['profile', 'user']].map(([v, i]) => { const n = v === 'chats' ? (LV && window.__mgUnreadChats ? window.__mgUnreadChats() : Object.keys(S.chats).length) : v === 'profile' ? admWaitN() : 0; if (v === 'profile' && S.me && !isAdmin()) return `<button class="mepill ${stack[0].v === v ? 'on' : ''}" data-act="pmenu">${avatar('@me', 'sm')}<span>${esc(meFirst() || t('tab_profile'))}</span>${ic('chev', 'rot90')}</button>`; return `<button class="${stack[0].v === v ? 'on' : ''}" data-act="tab" data-v="${v}">${v === 'chats' && LV && window.mgLogo ? mgLogo('tabmg') : ic(i)}${v === 'chats' && LV ? 'Magaam' : t('tab_' + v)}${n ? `<span class="dot num">${nf(n)}</span>` : ''}</button>`; }).join('')}</nav><button class="lang-pill dark" data-act="go" data-v="lang">${ic('globe')}${esc((LANGS.find(l => l.code === lang) || {}).name)}</button></div></header>` : '';
  const ae = document.activeElement; const keepF = ae && ['usq', 'q2'].includes(ae.id) ? { id: ae.id, s: ae.selectionStart, e: ae.selectionEnd } : null;
  const navKey = stack.length + ':' + c.v + ':' + (c.id || '') + ':' + (c.uid || ''); const still = navKey === lastNavKey; lastNavKey = navKey;
  const admOn = !!(LV && isAdmin()); document.documentElement.classList.toggle('admon', admOn);
  const admFlag = admOn ? `<button class="admflag" data-act="admmode">${small('shield')}<b>${FXL('adm_badge')}</b><span>· ${FXL('adm_exit')}</span></button>` : '';
  root.innerHTML = `${admFlag}<div class="app">${dnav}<div class="scroller"><div class="view ${r.tabs ? '' : 'no-tabs'}${still ? ' still' : ''}">${html}</div></div>${dsk ? '' : tabsHtml}${cta}${comp}</div>`;
  const sc = document.querySelector('.scroller');
  window.scrollTo(0, keep);
  document.documentElement.classList.toggle('gtop', c.v === 'home' && !dsk && !window.MG_APP);
  if (keepF) { const el = document.getElementById(keepF.id); if (el) { el.focus({ preventScroll: true }); try { el.setSelectionRange(keepF.s, keepF.e); } catch (x) {} } }
  if (rootTabs.includes(c.v) && stack.length === 1) stack[0] = c;
  const fid = document.getElementById('faceid'); if (fid) fid.addEventListener('change', async () => { if (fid.checked) { try { await faceidEnable(); S.me.faceid = true; save(); toast(t('saved_ok')); } catch (e) { fid.checked = false; toast(FXL('faceid_fail')); } } else { S.me.faceid = false; delete S.faceidCred; save(); toast(t('saved_ok')); } });
  const oath = document.getElementById('oath'); if (oath) oath.addEventListener('change', () => { document.getElementById('oathgo').disabled = !oath.checked; });
  // gallery dots
  const tr = document.getElementById('gtrack');
  if (tr) tr.addEventListener('scroll', () => { const i = Math.round(Math.abs(tr.scrollLeft) / tr.clientWidth), n = tr.children.length; document.querySelectorAll('#gdots i').forEach((d, j) => d.classList.toggle('on', i === j)); const g = tr.parentNode, pv = g.querySelector('.gnav.prev'), nx = g.querySelector('.gnav.next'), gc = g.querySelector('#gcount'); if (pv) pv.hidden = i <= 0; if (nx) nx.hidden = i >= n - 1; if (gc) gc.textContent = (i + 1) + ' / ' + n; }, { passive: true });
  // composer
  const msg = document.getElementById('msg');
  if (msg) {
    const auto = () => { msg.style.height = 'auto'; msg.style.height = Math.min(120, msg.scrollHeight) + 'px'; };
    msg.addEventListener('input', () => { c.draft = msg.value; auto(); }); auto();
    const doSend = () => { const v = msg.value; if (!v.trim()) return; c.draft = ''; if (r.composer === 'chat') sendChat(v); else if (LV) { const room = c.id, to = c.replyTo; c.replyTo = null; LV.roomSend(room, v.trim(), lang, to, isAdmin()).then(() => { dropData('c:sp:'); render(); setTimeout(scrollEnd, 50); }).catch(e => toast(FXL('send_fail'))); msg.value = ''; } else { S.rooms = S.rooms || {}; (S.rooms[c.id] = S.rooms[c.id] || []).push({ who: '@me', text: v.trim(), to: c.replyTo || undefined }); c.replyTo = null; save(); render(); } setTimeout(scrollEnd, 50); };
    document.getElementById('sendBtn').addEventListener('click', doSend);
    msg.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); doSend(); } });
    const sn = document.querySelector('[data-act=sharenum]'); if (sn) sn.addEventListener('click', ev => { ev.stopPropagation(); sendChat('', true); });
    if (c.v === 'chat' && S.chats[c.id] && S.chats[c.id].msgs.length) setTimeout(scrollEnd, 30);
  }
  if (window.MGAFTER) { try { window.MGAFTER(c); } catch (e) { console.warn(e); } }
  clearInterval(prayerTimer);
  if (c.v === 'home') prayerTimer = setInterval(() => { const el = document.getElementById('cd'); if (!el) return; const np = nextPrayer(); el.textContent = cdTxt(np.left); }, 20000);
}

/* ---------- boot ---------- */
const TR_LANGS = ['ur', 'id', 'ms', 'tr', 'bn', 'hi', 'fa', 'fr'];
const trTried = {};
function boot() {
  if (!boot.aw) { boot.aw = true; setTimeout(admWaitPoll, 1500); }
  if (!boot.dl) { boot.dl = true; if (/[?&](go|chat|shop|u)=/.test(location.search)) setTimeout(() => openDeep(location.href), 0); if (!window.MG_APP) setBadge(0); }
  if (!boot.inv) { boot.inv = true; const m = location.search.match(/[?&]i=([a-z0-9]+)/i); if (m) { S.mgInvite = m[1].toLowerCase(); save(); } }
  if (LV && !LV.ready && !boot.bg) {
    // signed-in before: show the app from the saved state at once, refresh the session in the background
    if (S.me && S.me.live) { boot.bg = true; LV.init().then(pr => { applyLive(pr); dropData(); if (!pr || (S.faceidCred && !unlocked) || !document.querySelector('.app')) boot(); else render(); }).catch(e => { console.warn(e); LV.ready = true; }); }
    else { if (!document.getElementById('splash')) root.innerHTML = `<div class="gate light" style="justify-content:center;align-items:center"><div style="width:72px">${logo()}</div></div>`; LV.init().then(pr => { applyLive(pr); boot(); }).catch(e => { console.warn(e); LV.ready = true; boot(); }); return; }
  }
  if (S.me && S.faceidCred && !unlocked) return gateLock();
  if (TR_LANGS.includes(lang) && !(window.TR && window.TR[lang]) && !trTried[lang]) {
    trTried[lang] = true; const sc = document.createElement('script'); sc.src = 'tr/' + lang + '.js?v=' + (window.NAKHLIO_V || 1);
    sc.onload = sc.onerror = () => boot(); document.head.appendChild(sc); return;
  }
  setDoc();
  const desk = !isPhone();
  document.body.classList.toggle('dsk', desk);
  if (!desk) {
    const vfLink = /[?&]go=passport/.test(location.search);
    if (!window.MG_APP && isInApp() && !isStandalone() && !S.webOk && !vfLink && !(DEMO && S.demoSkip)) return gateInApp();
    if (!window.MG_APP && !isStandalone() && !S.webOk && !vfLink && !(DEMO && S.demoSkip) && !S.installed) return gateInstall();
  }
  if (!S.lang) { if (window.MG_APP) { S.lang = lang; save(); } else return gateLang(false); }
  if (stack.length && stack[stack.length - 1].v === 'lang' && !document.querySelector('.app')) stack = [{ v: 'home' }];
  render(true);
  if (S.vfAfter && LV && LV.user && LV.profile) { delete S.vfAfter; save(); setTimeout(() => verifySheet(false, null, false, true), 400); }
  else if (S.vfAfter && LV && LV.ready && !LV.user && !boot.vfHint) { boot.vfHint = 1; setTimeout(() => { const w = sheet(`<h3>${small('camera')} ${FXL('vf_qr_t')}</h3><p style="line-height:1.55">${FXL('vf_qr_login')}</p><button class="btn green full" id="vfin">${FXL('vf_qr_in')}</button>`); document.body.appendChild(w); w.querySelector('#vfin').onclick = () => { w.remove(); authSheet(); }; }, 500); }
}
if (LV) {
  ADS.length = 0; PARCELS.length = 0; Object.keys(POSTS).forEach(k => { POSTS[k] = []; }); FAMILY.length = 0;
  MEN_ROOMS.concat(WOMEN_ROOMS).forEach(r => { r.msgs = []; r.n = 0; }); MEN_EVENTS.length = 0; WOMEN_EVENTS.length = 0;
  const wrapV = (name, pre) => { const f = V[name]; V[name] = (pp) => { try { pre(pp); } catch (e) { console.warn(e); } return f(pp); }; };
  ['ads', 'parcels', 'item', 'majlis', 'topic', 'family', 'explore', 'person', 'housing', 'transport', 'services', 'lst', 'home', 'saved'].forEach(n => wrapV(n, () => liveCommunity()));
  wrapV('men', () => liveSpace('men')); wrapV('women', () => liveSpace('women'));
  wrapV('room', (pp) => liveSpace(pp.id.split(':')[0])); wrapV('event', () => { if (isOwner()) { liveSpace('men'); liveSpace('women'); } else liveSpace(S.me && S.me.gender === 'f' ? 'women' : 'men'); });
  LV.onRoom && setTimeout(() => LV.onRoom(m => { if (m.author === meU()) return; dropData('c:sp:'); if (cur().v === 'room' && cur().id === m.room) { liveSpace(m.room.split(':')[0]); } }), 0);
}
if (LV) { const t0 = LV.mgTyping; LV.asAdmin = () => isAdmin(); LV.sysLabel = () => FXL('nk_admin');
  if (t0) LV.mgTyping = function () { const h = t0.apply(this, arguments); if (h && h.send) { const s0 = h.send; h.send = function () { if (isAdmin()) return; return s0.apply(this, arguments); }; } return h; }; }
window.NK = { lstCard, lstAll, usageCard, openSupport, fieldBad, errReq: () => XL('err_req'), verifySheet, canAdmin, chime, setBadge, isStandalone, isInApp, notifSheet, setLang: (l) => { if (!LANGS.some(x => x.code === l)) return; lang = l; S.lang = l; save(); if (LV && LV.user && LV.profile) LV.updateProfile({ ui_lang: l }).catch(() => {}); }, boot: () => boot(), isPhone, isAdmin, want, dropData, liveAv, pname, meFrom, applyLive, liveSyncChats, loadChat, V, t, L, ic, esc, small, img, avatar, vmark, commentsBlock, loc, nf, toast, sheet, go, back, render, save, openDM, authSheet, resizeImg, txt, cur,
  get S() { return S; }, get lang() { return lang; }, get stack() { return stack; } };
boot();
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !DEMO) {
  const hadCtl = !!navigator.serviceWorker.controller; let swReloaded = false;
  navigator.serviceWorker.register(window.MG_APP ? '/magaam/sw.js' : '/nakhlio/sw.js', { scope: window.MG_APP ? '/magaam/' : '/nakhlio/' })
    .then(reg => { document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); }); }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadCtl || swReloaded) return; swReloaded = true; const busy = document.querySelector('.sheet-wrap') || (document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName));
    if (!busy) location.reload(); else document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') location.reload(); }, { once: true }); });
  navigator.serviceWorker.addEventListener('message', (e) => { if (e.data && e.data.open) openDeep(e.data.open); });
}
})();

/* show/hide password: every password field gets an eye button */
(function () {
  const EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.7 0 3.2-.5 4.5-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
  const lbl = (on) => { const o = window.FX && window.FX[on ? 'pw_hide' : 'pw_show']; return o && window.NK ? window.NK.L(o) : (on ? 'Hide password' : 'Show password'); };
  const wrap = () => document.querySelectorAll('input[type="password"]:not([data-eye]), input[data-eye="open"]:not([data-eyed])').forEach(inp => {
    if (inp.dataset.eyed) return; inp.dataset.eyed = '1'; if (!inp.dataset.eye) inp.dataset.eye = 'pw';
    const box = document.createElement('div'); box.className = 'pwwrap'; inp.parentNode.insertBefore(box, inp); box.appendChild(inp);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pweye'; b.innerHTML = EYE; b.setAttribute('aria-label', lbl(false)); b.title = lbl(false);
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; inp.dataset.eye = show ? 'open' : 'pw'; b.innerHTML = show ? EYE_OFF : EYE; b.setAttribute('aria-label', lbl(show)); b.title = lbl(show); inp.focus(); });
    box.appendChild(b);
  });
  new MutationObserver(wrap).observe(document.documentElement, { childList: true, subtree: true });
})();
