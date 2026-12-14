// Immersive layer: top navigation and the scroll-driven home page. Content only — URLs and SEO stay in content*.mjs / biz.mjs.
const T = (en, ru) => ({ en, ru });

export const NAV = T(
  [['/films/', 'Films'], ['/commercials/', 'Reels'], ['/websites/', 'Websites'], ['/crm/', 'CRM'], ['/ai-agents/', 'AI'], ['/prices/', 'Prices'], ['/articles/', 'Journal']],
  [['/films/', 'Фильмы'], ['/commercials/', 'Рилсы'], ['/websites/', 'Сайты'], ['/crm/', 'CRM'], ['/ai-agents/', 'AI'], ['/prices/', 'Цены'], ['/articles/', 'Журнал']],
);

export const HOME = {
  en: {
    tabs: ['Studio', 'Films', 'Reels', 'Websites', 'CRM', 'AI assistant', 'Contact'],
    menu: 'Menu', scroll: 'Scroll',
    hero: { k: 'Digital studio', making: 'We make', words: ['films', 'reels', 'websites', 'CRM systems', 'AI assistants'], p: 'From the idea to the result — film, design and technology in one studio.' },
    ch: [
      { id: 'film', kick: 'We make films for you', h: 'Films and ads for the big screen', p: 'Short films, brand films and commercials made with AI: script, direction, picture, colour and sound — finished like cinema.', a: [['/commercials/', 'Commercials'], ['/films/', 'Films']] },
      { id: 'reels', kick: 'We make reels for you', h: 'Reels people watch to the end', p: 'Vertical stories for Instagram, TikTok and Shorts: a hook in the first second, edit, colour and captions for every platform.', a: [['/commercials/', 'Order reels']] },
      { id: 'web', kick: 'We build websites', h: 'Websites that sell', p: 'Design, code and copy in several languages. From a landing page to a company website with a request form and an AI helper.', a: [['/websites/', 'Websites'], ['/portfolio/', 'Portfolio']] },
      { id: 'crm', kick: 'We build CRM systems for your business', h: 'A CRM system made for your business', p: 'Requests, deals, money, partners and reports in one system built around your processes — on a computer and a phone, in the languages of your team.', stats: [['5', 'roles'], ['2', 'languages'], ['24/7', 'money in real time']], a: [['/crm/', 'CRM'], ['/crm-china/', 'CRM for trade with China']] },
      { id: 'ai', kick: 'We create AI assistants for you', h: 'An AI assistant that answers for you', p: 'A client writes on the website, Telegram, WhatsApp or Avito — the assistant replies in seconds, in your brand’s voice, in any language.', chat: [['u', 'How much is a landing page?'], ['a', 'From 20,000 ₽, about a week. Want a brief?'], ['u', 'Yes, in Chinese too'], ['a', 'Done — 6 languages and a request form.']], a: [['/ai-agents/', 'AI agents'], ['/chatbots/', 'Chatbots']] },
    ],
    end: { kick: 'Let’s make it', h: 'Tell us the idea', p: 'We will do the rest. We reply within a working day.', tg: 'Telegram', wa: 'WhatsApp', start: 'Start a project' },
    all: 'All directions',
  },
  ru: {
    tabs: ['Студия', 'Кино', 'Рилсы', 'Сайты', 'CRM', 'AI-ассистент', 'Связь'],
    menu: 'Меню', scroll: 'Листайте',
    hero: { k: 'Digital-студия', making: 'We make', words: ['films', 'reels', 'websites', 'CRM systems', 'AI assistants'], p: 'От идеи до результата — кино, дизайн и технологии в одной студии.' },
    ch: [
      { id: 'film', kick: 'We make films for you', h: 'Фильмы и реклама для большого экрана', p: 'Короткометражки, имиджевые фильмы и рекламные ролики с AI: сценарий, режиссура, картинка, цвет и звук — на уровне кино.', a: [['/commercials/', 'Реклама'], ['/films/', 'Фильмы']] },
      { id: 'reels', kick: 'We make reels for you', h: 'Рилсы, которые досматривают', p: 'Вертикальные истории для Instagram, TikTok и Shorts: крючок в первую секунду, монтаж, цвет и субтитры под каждую площадку.', a: [['/commercials/', 'Заказать рилсы']] },
      { id: 'web', kick: 'We build websites', h: 'Сайты, которые продают', p: 'Дизайн, код и тексты на нескольких языках. От лендинга до сайта компании с формой заявки и ИИ-помощником.', a: [['/websites/', 'Сайты'], ['/portfolio/', 'Портфолио']] },
      { id: 'crm', kick: 'We build CRM systems for your business', h: 'CRM-система для вашего бизнеса', p: 'Заявки, сделки, деньги, партнёры и отчёты в одной системе под ваши процессы — на компьютере и телефоне, на языках вашей команды.', stats: [['5', 'ролей'], ['2', 'языка'], ['24/7', 'деньги онлайн']], a: [['/crm/', 'CRM'], ['/crm-china/', 'CRM для торговли с Китаем']] },
      { id: 'ai', kick: 'We create AI assistants for you', h: 'AI-ассистент, который отвечает за вас', p: 'Клиент пишет на сайте, в Telegram, WhatsApp или на Авито — ассистент отвечает за секунды, голосом вашего бренда, на любом языке.', chat: [['u', 'Сколько стоит лендинг?'], ['a', 'От 20 000 ₽, около недели. Прислать бриф?'], ['u', 'Да, и на китайском'], ['a', 'Готово — 6 языков и форма заявки.']], a: [['/ai-agents/', 'AI-агенты'], ['/chatbots/', 'Чат-боты']] },
    ],
    end: { kick: 'Let’s make it', h: 'Расскажите идею', p: 'Остальное сделаем мы. Отвечаем в течение рабочего дня.', tg: 'Telegram', wa: 'WhatsApp', start: 'Начать проект' },
    all: 'Все направления',
  },
};

export const SLIDES = {
  en: {
    nav: [['#s1', 'Films'], ['#s2', 'Reels'], ['#s3', 'Websites'], ['#s4', 'CRM'], ['#s5', 'AI'], ['/prices/', 'Prices'], ['#s7', 'Contact']],
    discover: 'Discover', all: 'All directions', prev: 'Previous', next: 'Next', write: 'Write to us in Telegram',
    s: [
      { id: 'studio', k: 'VERGHÉTHORN · Worldwide', t: ['Digital', 'studio'], p: 'Films, reels, websites, CRM systems and AI assistants — made by one studio, with one taste.', href: '/about/', card: 'Our studio' },
      { id: 'films', k: 'Big-screen stories for brands', t: ['Films', '& Ads'], p: 'Brand films, commercials and short films made with AI — script, direction, picture, colour and sound at the level of the big screen.', href: '/films/', card: 'Films & ads' },
      { id: 'reels', k: 'For Instagram, TikTok and Shorts', t: ['Reels', 'that hold'], p: 'Vertical videos for Instagram, TikTok and Shorts: a hook in the first second, edit, colour and captions for every platform.', href: '/commercials/', card: 'Reels' },
      { id: 'web', k: 'Your business, online', t: ['Websites', 'that sell'], p: 'Landing pages and company websites in several languages — with a request form and an AI helper that answers visitors.', href: '/websites/', card: 'Websites' },
      { id: 'crm', k: 'Every deal in one place', t: ['CRM', 'systems'], p: 'Requests, deals, money, partners and reports in one system built around your business — on a computer and a phone.', href: '/crm/', card: 'CRM systems' },
      { id: 'ai', k: 'Answers your clients 24/7', t: ['AI', 'assistants'], p: 'An assistant with the voice of your brand: answers clients 24/7 on the website, in Telegram, WhatsApp and on Avito — in any language.', href: '/ai-agents/', card: 'AI assistants' },
      { id: 'design', k: 'One style everywhere', t: ['Brand', 'design'], p: 'Visual identity, product visuals and packaging, presentations and ad creatives — one style across every channel.', href: '/product-design/', card: 'Design' },
    ],
  },
  ru: {
    nav: [['#s1', 'Фильмы'], ['#s2', 'Рилсы'], ['#s3', 'Сайты'], ['#s4', 'CRM'], ['#s5', 'AI'], ['/prices/', 'Цены'], ['#s7', 'Связь']],
    discover: 'Подробнее', all: 'Все направления', prev: 'Назад', next: 'Вперёд', write: 'Написать в Telegram',
    s: [
      { id: 'studio', k: 'VERGHÉTHORN · по всему миру', t: ['Digital-', 'студия'], p: 'Фильмы, рилсы, сайты, CRM-системы и AI-ассистенты — одна студия, один вкус.', href: '/about/', card: 'Наша студия' },
      { id: 'films', k: 'Кино для брендов', t: ['Фильмы', 'и реклама'], p: 'Имиджевые фильмы, рекламные ролики и короткометражки с AI — сценарий, режиссура, картинка, цвет и звук уровня большого экрана.', href: '/films/', card: 'Фильмы и реклама' },
      { id: 'reels', k: 'Для Instagram, TikTok и Shorts', t: ['Рилсы,', 'которые смотрят'], p: 'Вертикальные ролики для Instagram, TikTok и Shorts: крючок в первую секунду, монтаж, цвет и субтитры под каждую площадку.', href: '/commercials/', card: 'Рилсы' },
      { id: 'web', k: 'Ваш бизнес — онлайн', t: ['Сайты,', 'которые продают'], p: 'Лендинги и сайты компаний на нескольких языках — с формой заявки и AI-помощником, который отвечает посетителям.', href: '/websites/', card: 'Сайты' },
      { id: 'crm', k: 'Все сделки в одном месте', t: ['CRM-', 'системы'], p: 'Заявки, сделки, деньги, партнёры и отчёты в одной системе под ваш бизнес — на компьютере и в телефоне.', href: '/crm/', card: 'CRM-системы' },
      { id: 'ai', k: 'Отвечает клиентам 24/7', t: ['AI-', 'ассистенты'], p: 'Ассистент с голосом вашего бренда: отвечает клиентам 24/7 на сайте, в Telegram, WhatsApp и на Авито — на любом языке.', href: '/ai-agents/', card: 'AI-ассистенты' },
      { id: 'design', k: 'Единый стиль везде', t: ['Дизайн', 'бренда'], p: 'Фирменный стиль, визуалы продукта и упаковки, презентации и рекламные креативы — единый стиль во всех каналах.', href: '/product-design/', card: 'Дизайн' },
    ],
  },
};
