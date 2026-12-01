// Portfolio section: /portfolio/ (EN) and /ru/portfolio/ (RU). Images: /media/pf/<id>-<n>-<lang>.jpg (real interfaces).
export const PORTFOLIO_UI = {
  en: {
    title: 'Portfolio — websites, CRM, apps, games and AI agents | VERGHÉTHORN', desc: 'Seven real VERGHÉTHORN projects: a multilingual corporate website, a custom CRM, mobile apps, a browser 3D game and AI agents. Real interfaces, live links.',
    nav: 'Portfolio', h1: 'Portfolio', sub: 'Seven real products — designed, built and launched by the studio. Every screen here is the actual interface.',
    open: 'Open project', more: 'View images', cat: 'Category', status: 'Status', of: 'of',
    cta: { h: 'Need something like this?', p: 'A website, a CRM, an app or an AI agent built around your business.', a: 'Start a project' },
  },
  ru: {
    title: 'Портфолио — сайты, CRM, приложения, игры и AI-агенты | VERGHÉTHORN', desc: 'Семь реальных проектов VERGHÉTHORN: многоязычный корпоративный сайт, индивидуальная CRM, мобильные приложения, браузерная 3D-игра и AI-агенты. Настоящие интерфейсы, живые ссылки.',
    nav: 'Портфолио', h1: 'Портфолио', sub: 'Семь реальных продуктов, которые студия спроектировала, разработала и запустила. Каждый экран здесь — настоящий интерфейс.',
    open: 'Открыть проект', more: 'Смотреть изображения', cat: 'Направление', status: 'Статус', of: 'из',
    cta: { h: 'Нужно что-то похожее?', p: 'Сайт, CRM, приложение или AI-агент под ваш бизнес.', a: 'Начать проект' },
  },
};
const T = (en, ru) => ({ en, ru });
export const PORTFOLIO = [
  { id: 'expo', name: 'HermesExpo International', href: { en: '/hermesexpo/b/', ru: '/hermesexpo/b/ru/' },
    cat: T('Corporate website · B2B · 6 languages', 'Корпоративный сайт · B2B · 6 языков'),
    lead: T('A cinematic website for a Foshan-based supplier of turnkey hotels, factories, machinery and urban spaces.', 'Кинематографичный сайт поставщика из Фошаня: гостиницы, заводы, спецтехника и городская среда под ключ.'),
    points: T(['Six languages, including Chinese, Kazakh, Kyrgyz and Uzbek', 'Full-screen scenes with a particle transition', 'Interactive 3D globe of delivery routes', 'An assistant that sends requests straight into the CRM'], ['Шесть языков, включая китайский, казахский, кыргызский и узбекский', 'Полноэкранные сцены с переходом через частицы', 'Интерактивный 3D-глобус маршрутов поставок', 'Помощник, который передаёт заявку прямо в CRM']),
    status: T('Live website', 'Действующий сайт') },
  { id: 'crm', name: 'Hermes CRM', href: { en: '/hermes/', ru: '/hermes/' },
    cat: T('Custom CRM · Russian / Chinese', 'Индивидуальная CRM · русский / китайский'),
    lead: T('A bilingual CRM for China–Russia trade: requests, costings, deals, money, loans and the team in one system.', 'Двуязычная CRM для торговли Китай — Россия: заявки, расчёты, сделки, деньги, займы и команда в одной системе.'),
    points: T(['Role-based access for five roles', 'Live deal map with arcs from Foshan', 'Money, loans with contracts, reconciliation', 'Central-bank rates every morning'], ['Права доступа для пяти ролей', 'Живая карта сделок с дугами из Фошаня', 'Деньги, займы с договорами, акт сверки', 'Курсы ЦБ каждое утро']),
    status: T('Working system · sign-in for staff, demo on request', 'Рабочая система · вход для сотрудников, демо по запросу') },
  { id: 'nakhlio', name: 'Nakhlio', href: { en: '/nakhlio/', ru: '/nakhlio/' },
    cat: T('Multi-service app · PWA · 11 languages', 'Мультисервисное приложение · PWA · 11 языков'),
    lead: T('An all-in-one app for newcomers to Medina: housing, transport, services, classifieds and community.', 'Приложение «всё в одном» для приезжих в Медину: жильё, транспорт, услуги, объявления и сообщество.'),
    points: T(['Right-to-left Arabic, Urdu and Persian', 'Housing, transport and business services', 'Community spaces with member verification', 'Prayer times on the home screen'], ['Арабский, урду и персидский справа налево', 'Жильё, транспорт и услуги для бизнеса', 'Сообщество с проверкой участников', 'Время намазов на главном экране']),
    status: T('Published app · best on a phone', 'Опубликованное приложение · лучше открывать с телефона') },
  { id: 'magaam', name: 'Magaam', href: { en: '/magaam/', ru: '/magaam/' },
    cat: T('Mobile app · PWA', 'Мобильное приложение · PWA'),
    lead: T('Conversations in your own language with automatic translation — installed without an app store.', 'Общение на своём языке с автоматическим переводом — устанавливается без магазина приложений.'),
    points: T(['Home-screen install with a guide', 'Password-free sign-in by e-mail code', '11 interface languages', 'Part of the Nakhlio ecosystem'], ['Установка на экран с подсказкой', 'Вход без пароля — код на почту', '11 языков интерфейса', 'Часть экосистемы Nakhlio']),
    status: T('Published app · opens on a phone', 'Опубликованное приложение · открывается на телефоне') },
  { id: 'site', name: 'VERGHÉTHORN', href: { en: '/', ru: '/' },
    cat: T('Studio website · cinematic web', 'Сайт студии · кинематографичный веб'),
    lead: T('This website: a full-screen slider in 4K where each card opens into the whole screen, our name standing on a mountain, service pages, prices in dollars and a live AI agent.', 'Этот сайт: полноэкранный слайдер в 4K, где каждая карточка раскрывается на весь экран, наше имя на склоне горы, страницы услуг, цены в долларах и живой AI-агент.'),
    points: T(['A card grows into the background, with its own sound', 'Photos in 4K, a separate crop for phones', 'Prices page, service pages and articles', 'English and Russian'], ['Карточка вырастает в фон, у каждой свой звук', 'Фото в 4K, отдельный кадр для телефона', 'Страница цен, страницы услуг и статьи', 'Английский и русский']),
    status: T('Live website', 'Действующий сайт') },
];
