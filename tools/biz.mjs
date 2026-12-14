// Development services (CRM, websites, chatbots) + Hermes CRM case. Pages: /development/, /crm/, /crm-china/, /websites/, /chatbots/, /cases/hermes-crm/
// Facts only from real projects (VERGHETHORN-DIGITAL-PORTFOLIO). Prices "from" = the same as on Avito.
const T = (en, ru) => ({ en, ru });

export const CONTACT = { tg: 'https://t.me/VERGHETHORN', tgName: '@VERGHETHORN', wa: 'https://wa.me/905369318898', lead: 'https://fcbqgqecuydxscocuwej.supabase.co/functions/v1/site-lead', click: 'https://fcbqgqecuydxscocuwej.supabase.co/functions/v1/site-click' };

export const BIZ_UI = {
  en: { hub: 'Development', from: 'from', rub: '', prices: 'Prices', steps: 'How we work', faq: 'Questions', start: 'Discuss your project', case: 'Case study', see: 'See the case', also: 'Also', facts: 'At a glance', updated: 'Updated', note: 'Final price is fixed after a short call about your tasks. We work remotely, under contract, with staged payment.',
    c: { h: 'Discuss your project', p: 'Write in a messenger or leave a request — we reply within a working day, usually much sooner.', tg: 'Write in Telegram', wa: 'Write in WhatsApp', or: 'or leave a request', svc: 'What do you need?', other: 'Something else', msg: 'Your task', msgPh: 'A few words about your business and what you want to build', name: 'Name', contact: 'Telegram, WhatsApp, phone or email', send: 'Send request', sending: 'Sending…', ok: 'Thank you! The request has been sent — we will reply shortly.', err: 'Could not send. Please write to us in Telegram or by email:', need: 'Please leave a way to contact you.', waText: 'Hello! I would like to discuss a project' } },
  ru: { hub: 'Разработка', from: 'от', rub: '', prices: 'Цены', steps: 'Как работаем', faq: 'Вопросы', start: 'Обсудить проект', case: 'Кейс', see: 'Смотреть кейс', also: 'Ещё услуги', facts: 'Коротко', updated: 'Обновлено', note: 'Точную стоимость называем после короткого созвона о ваших задачах. Работаем удалённо, по договору, оплата поэтапно.',
    c: { h: 'Обсудить проект', p: 'Напишите в мессенджер или оставьте заявку — отвечаем в течение рабочего дня, обычно гораздо быстрее.', tg: 'Написать в Telegram', wa: 'Написать в WhatsApp', or: 'или оставьте заявку', svc: 'Что нужно?', other: 'Другое', msg: 'Ваша задача', msgPh: 'Пара слов о бизнесе и о том, что хотите сделать', name: 'Имя', contact: 'Telegram, WhatsApp, телефон или почта', send: 'Отправить заявку', sending: 'Отправляю…', ok: 'Спасибо! Заявка отправлена — скоро ответим.', err: 'Не получилось отправить. Напишите нам в Telegram или на почту:', need: 'Оставьте, пожалуйста, способ связи.', waText: 'Здравствуйте! Хочу обсудить проект' } },
};

export const BIZ = [
  {
    slug: 'crm', img: '/media/s/crm-2560.webp', kind: 'crm',
    en: {
      title: 'Custom CRM development for your business — from $600 | VERGHÉTHORN',
      desc: 'A CRM built around how your company actually works: requests, deals, clients, money, reports and roles. Web and mobile, several languages. From $600.',
      name: 'Custom CRM development',
      h1: 'A CRM built for your business — not your business bent to a CRM',
      lead: 'Requests, clients, deals, money and reports in one system that follows your real processes. Works on a computer and a phone, in the languages your team speaks.',
      facts: [['Price', 'from $600'], ['First prototype', 'in 1–2 weeks'], ['Typical project', '3–8 weeks'], ['Languages', 'any, e.g. Russian + Chinese'], ['Works on', 'web, phone, installable app']],
      sections: [
        { h: 'What we build', list: ['One base of clients and counterparties', 'Requests, orders and deals with stages and a sales funnel', 'Roles and access: director, managers, accountant and partners each see only their part', 'Money: payments, debts, currencies, loans, reconciliation statements', 'Dashboards and reports for the owner', 'Automation of routine steps and reminders', 'Integrations: website forms, email, messengers, currency rates, documents', 'AI assistant inside the CRM — on request'] },
        { h: 'Custom CRM or Bitrix24 / amoCRM?', p: ['A ready-made CRM is a good start when your process is standard. A custom one pays off when the standard one forces workarounds: several currencies and partners, unusual approval chains, two-language teams, money that moves between companies. We tell you honestly which option fits after the first call.'] },
        { h: 'Technology', p: ['Modern web application (React, TypeScript) on a reliable cloud database with row-level access rights. Every change of money or status goes through server functions that check the user’s role; financial records are never deleted, only cancelled with a reason.'] },
      ],
      steps: [['Call, 30 minutes', 'We go through how your work flows today and where it breaks.'], ['Scheme and prototype', 'You see the screens before development starts.'], ['Development in stages', 'Every week you see a working result.'], ['Launch', 'Training for the team and support after launch.']],
      prices: [['CRM development from scratch', 600], ['Analysis of processes and choice of CRM', 60], ['Data migration from Excel or another CRM', 60], ['Integration with email, messengers and services', 120], ['Automation scenarios', 120], ['Team training', 40]],
      faq: [['How much does a custom CRM cost?', 'From $600 for a CRM with one or two key processes. Larger systems with money, partners and several roles are priced after a call — we give a fixed estimate per stage.'], ['How long does it take?', 'The first clickable prototype is ready in 1–2 weeks. A typical working version takes 3–8 weeks, delivered in stages.'], ['Can you move our data from Excel?', 'Yes. We import clients, deals and history from Excel, Google Sheets or another CRM.'], ['Do you work with companies outside Russia?', 'Yes. We work remotely and build interfaces in several languages — for example Russian and Chinese.'], ['Who owns the system?', 'You do. The system and data belong to your company; we can also support it monthly.']],
      caseLink: true,
    },
    ru: {
      title: 'Разработка CRM под ваш бизнес — от $600 | VERGHÉTHORN',
      desc: 'Индивидуальная CRM под ваши процессы: заявки, сделки, клиенты, деньги, отчёты и права доступа. Компьютер и телефон, несколько языков. От $600.',
      name: 'Разработка CRM под бизнес',
      h1: 'CRM, сделанная под ваш бизнес, а не бизнес под CRM',
      lead: 'Заявки, клиенты, сделки, деньги и отчёты — в одной системе, которая повторяет ваши реальные процессы. Работает на компьютере и телефоне, на языках вашей команды.',
      facts: [['Цена', 'от $600'], ['Первый прототип', 'за 1–2 недели'], ['Обычный проект', '3–8 недель'], ['Языки', 'любые, например русский + китайский'], ['Где работает', 'браузер, телефон, приложение на экране']],
      sections: [
        { h: 'Что разрабатываем', list: ['Единую базу клиентов и контрагентов', 'Заявки, заказы и сделки с этапами и воронкой продаж', 'Роли и доступы: директор, менеджеры, бухгалтер и партнёры видят только своё', 'Деньги: оплаты, долги, валюты, займы, акты сверки', 'Аналитику и отчёты для руководителя', 'Автоматизацию рутинных шагов и напоминания', 'Интеграции: заявки с сайта, почта, мессенджеры, курсы валют, документы', 'ИИ-помощника внутри CRM — по запросу'] },
        { h: 'Своя CRM или Битрикс24 / amoCRM?', p: ['Готовая CRM — хороший старт, если процесс стандартный. Своя окупается, когда готовая заставляет обходить ограничения: несколько валют и партнёров, нестандартные согласования, команда на двух языках, деньги, которые ходят между компаниями. Какой вариант подходит вам, честно скажем после первого созвона.'] },
        { h: 'Технологии', p: ['Современное веб-приложение (React, TypeScript) на надёжной облачной базе с правами доступа на уровне каждой строки. Любое изменение денег или статуса проходит через серверные функции с проверкой роли; финансовые записи не удаляются — только отменяются с указанием причины.'] },
      ],
      steps: [['Созвон 30 минут', 'Разбираем, как устроена ваша работа сейчас и где она ломается.'], ['Схема и прототип', 'Вы видите экраны до начала разработки.'], ['Разработка по этапам', 'Каждую неделю показываем работающий результат.'], ['Запуск', 'Обучение команды и поддержка после запуска.']],
      prices: [['Разработка CRM с нуля', 600], ['Анализ процессов и подбор CRM', 60], ['Перенос данных из Excel и других CRM', 60], ['Интеграция с почтой, мессенджерами и сервисами', 120], ['Настройка автоматизаций и сценариев', 120], ['Обучение сотрудников', 40]],
      faq: [['Сколько стоит разработка CRM?', 'От $600 за CRM с одним-двумя ключевыми процессами. Большие системы с деньгами, партнёрами и несколькими ролями оцениваем после созвона — даём фиксированную цену на каждый этап.'], ['Сколько времени занимает разработка?', 'Кликабельный прототип — за 1–2 недели. Рабочая версия обычно 3–8 недель, сдаём по этапам.'], ['Перенесёте наши данные из Excel?', 'Да. Переносим клиентов, сделки и историю из Excel, Google Таблиц или другой CRM.'], ['Работаете с компаниями не из России?', 'Да. Работаем удалённо и делаем интерфейс на нескольких языках — например, на русском и китайском.'], ['Кому принадлежит система?', 'Вам. Система и данные принадлежат вашей компании; при желании берём на ежемесячную поддержку.']],
      caseLink: true,
    },
  },
  {
    slug: 'crm-china', img: 'crm-2', kind: 'crm',
    en: {
      title: 'CRM for China–Russia trade and import — Russian & Chinese | VERGHÉTHORN',
      desc: 'A bilingual CRM for importers and suppliers working between China and Russia: requests, costings, exchange rates, deals, money with partners, loans and reconciliation.',
      name: 'CRM for China–Russia trade',
      h1: 'CRM for trade between China and Russia — in Russian and Chinese',
      lead: 'One system where the Chinese and Russian sides see the same path of money and goods — each in its own language. Built from a real project, Hermes CRM.',
      facts: [['Interface', 'Russian + Chinese'], ['Currencies', 'RUB, CNY, USD and others'], ['Exchange rates', 'Central Bank rates every morning'], ['Based on', 'real project Hermes CRM'], ['Price', 'from $600']],
      sections: [
        { h: 'The problems it solves', list: ['Requests and costings scattered across WeChat, WhatsApp and spreadsheets', 'Who calculates the request, at which rate, and who approved it', 'How much of the supplier’s money the Russian partner is holding', 'Logistics, customs and certification costs that eat the margin', 'Loans between companies and their repayment schedule', 'A reconciliation statement that takes days to assemble'] },
        { h: 'What is inside', list: ['Requests with a questionnaire per product direction', 'Costing → director’s check → partner’s costing → quote to the client', 'Deals with stages, balance and a live map of shipments', 'Money: currencies, money held by the partner, loans with contracts, reconciliation statement', 'Purchase rate entered by the partner and compared with the Central Bank rate', 'Team page with tasks and workload', 'Roles: director, assistant, managers, accountant, partner in Russia'] },
        { h: 'Why bilingual matters', p: ['When the supplier’s team reads Chinese and the Russian partner reads Russian, every “translation” in a chat is a chance for a mistake in a price or a rate. In this CRM each user works in their language, and the numbers are the same for everyone.'] },
      ],
      steps: [['Call', 'We map your chain: supplier, partner, client, money and documents.'], ['Prototype', 'Screens in both languages before development.'], ['Development in stages', 'Requests and costings first, then deals, then money.'], ['Launch', 'Training for both sides and support.']],
      prices: [['Bilingual CRM for import / export', 600], ['Data migration from spreadsheets', 60], ['Exchange-rate and reconciliation module', 120]],
      faq: [['Can the interface be in Chinese?', 'Yes. Every screen, notification and term exists in Russian and Chinese; each user chooses their language.'], ['Does it handle several currencies?', 'Yes: roubles, yuan, dollars and others, with daily Central Bank rates and the partner’s purchase rate.'], ['Is this a real product or a concept?', 'It is based on Hermes CRM — a working CRM we built for a Chinese supplier and its partner in Russia. Your version is built for your own chain.'], ['Do you sign a contract?', 'Yes, we work under contract with staged payment.']],
      caseLink: true,
    },
    ru: {
      title: 'CRM для торговли с Китаем и импорта — на русском и китайском | VERGHÉTHORN',
      desc: 'Двуязычная CRM для импортёров и поставщиков, работающих между Китаем и Россией: заявки, расчёты, курсы валют, сделки, деньги у партнёра, займы и акт сверки.',
      name: 'CRM для торговли с Китаем',
      h1: 'CRM для торговли между Китаем и Россией — на русском и китайском',
      lead: 'Одна система, в которой китайская и российская стороны видят один и тот же путь денег и товара — каждая на своём языке. Сделана на основе реального проекта Hermes CRM.',
      facts: [['Интерфейс', 'русский + китайский'], ['Валюты', 'рубль, юань, доллар и другие'], ['Курсы', 'курс ЦБ каждое утро'], ['Основа', 'реальный проект Hermes CRM'], ['Цена', 'от $600']],
      sections: [
        { h: 'Какие проблемы решает', list: ['Заявки и расчёты разбросаны по WeChat, WhatsApp и таблицам', 'Непонятно, кто считает заявку, по какому курсу и кто её утвердил', 'Сколько денег поставщика сейчас у российского партнёра', 'Логистика, таможня и сертификация съедают маржу незаметно', 'Займы между компаниями и график их возврата', 'Акт сверки собирается днями'] },
        { h: 'Что внутри', list: ['Заявки с анкетой под каждое направление товара', 'Расчёт → проверка директора → расчёт партнёра → коммерческое предложение клиенту', 'Сделки с этапами, балансом и живой картой поставок', 'Деньги: валюты, деньги у партнёра, займы с договорами, акт сверки', 'Курс покупки вводит партнёр, система сравнивает его с курсом ЦБ', 'Команда: задачи и нагрузка сотрудников', 'Роли: директор, помощник, менеджеры, бухгалтер, партнёр в России'] },
        { h: 'Почему важны два языка', p: ['Когда команда поставщика читает по-китайски, а партнёр в России — по-русски, каждый «перевод» в чате — риск ошибки в цене или курсе. В этой CRM каждый работает на своём языке, а цифры у всех одни и те же.'] },
      ],
      steps: [['Созвон', 'Рисуем вашу цепочку: поставщик, партнёр, клиент, деньги и документы.'], ['Прототип', 'Экраны на двух языках до начала разработки.'], ['Разработка по этапам', 'Сначала заявки и расчёты, потом сделки, потом деньги.'], ['Запуск', 'Обучение обеих сторон и поддержка.']],
      prices: [['Двуязычная CRM для импорта и экспорта', 600], ['Перенос данных из таблиц', 60], ['Модуль курсов валют и акта сверки', 120]],
      faq: [['Интерфейс может быть на китайском?', 'Да. Все экраны, уведомления и термины есть на русском и китайском; каждый пользователь выбирает свой язык.'], ['Работает с несколькими валютами?', 'Да: рубль, юань, доллар и другие, с ежедневным курсом ЦБ и курсом покупки партнёра.'], ['Это реальный продукт или концепт?', 'В основе — Hermes CRM, рабочая CRM, которую мы сделали для китайского поставщика и его партнёра в России. Вашу версию делаем под вашу цепочку.'], ['Работаете по договору?', 'Да, по договору с поэтапной оплатой.']],
      caseLink: true,
    },
  },
  {
    slug: 'websites', img: 'web-new', kind: 'site',
    en: {
      title: 'Website development — landing pages and company websites from $250 | VERGHÉTHORN',
      desc: 'Landing pages and company websites that bring requests: fast, mobile-first, multilingual, with a request form and an AI assistant. From $250.',
      name: 'Websites',
      h1: 'A website that brings requests, not just “exists”',
      lead: 'Clear, fast, comfortable on a phone — with a request form and an assistant that answers visitors and passes the request to you.',
      facts: [['Landing page', 'from $250'], ['Company website', 'from $550'], ['Multilingual', 'from $750'], ['Requests', 'to email, messenger or CRM'], ['Examples', 'HermesExpo, VERGHÉTHORN']],
      sections: [
        { h: 'What we make', list: ['Landing pages and business-card websites', 'Company websites with services and projects', 'Websites in several languages (Russian, English, Chinese and others)', 'Request forms that send leads to email, a messenger or a CRM', 'AI assistant on the website that answers and collects requests', 'Mobile version, domain, hosting, launch'] },
        { h: 'Examples', list: ['HermesExpo — corporate website of a supplier from China in six languages, with a 3D globe of projects and an assistant that sends requests straight to the CRM', 'VERGHÉTHORN — the studio website with portfolio and articles in two languages'] },
      ],
      steps: [['Brief', 'Goals, audience and examples you like.'], ['Structure and design', 'You see the website before development.'], ['Development and content', 'Texts, images, forms.'], ['Launch', 'Domain, hosting, request delivery, edits.']],
      prices: [['Landing page', 250], ['Company website', 550], ['Multilingual website', 750], ['AI assistant for a website', 190], ['Website improvements', 60]],
      faq: [['How much does a landing page cost?', 'From $250. A company website with several sections — from $550; multilingual — from $750.'], ['How long does it take?', 'A landing page — about 1–2 weeks; a company website — 2–5 weeks depending on content.'], ['Where do requests go?', 'Wherever convenient: email, Telegram, WhatsApp or straight into your CRM.'], ['Do you write the texts?', 'Yes, we can write texts and prepare images, or work with yours.']],
    },
    ru: {
      title: 'Разработка сайтов — лендинг и сайт компании от $250 | VERGHÉTHORN',
      desc: 'Лендинги и сайты компаний, которые приводят заявки: быстрые, удобные с телефона, на нескольких языках, с формой заявки и ИИ-помощником. От $250.',
      name: 'Сайты под ключ',
      h1: 'Сайт, который приводит заявки, а не просто «есть»',
      lead: 'Понятный, быстрый, удобный с телефона — с формой заявки и помощником, который отвечает посетителям и передаёт заявку вам.',
      facts: [['Лендинг', 'от $250'], ['Сайт компании', 'от $550'], ['Несколько языков', 'от $750'], ['Заявки', 'на почту, в мессенджер или CRM'], ['Примеры', 'HermesExpo, VERGHÉTHORN']],
      sections: [
        { h: 'Что делаем', list: ['Лендинги и сайты-визитки', 'Сайты компаний с каталогом услуг и проектов', 'Сайты на нескольких языках (русский, английский, китайский и другие)', 'Формы заявок — заявки приходят на почту, в мессенджер или CRM', 'ИИ-помощника на сайте, который отвечает и собирает заявки', 'Мобильную версию, домен, хостинг, запуск'] },
        { h: 'Примеры работ', list: ['HermesExpo — корпоративный сайт поставщика из Китая на шести языках, с 3D-глобусом проектов и помощником, который передаёт заявку прямо в CRM', 'VERGHÉTHORN — сайт студии с портфолио и статьями на двух языках'] },
      ],
      steps: [['Бриф', 'Цели, аудитория и примеры, которые нравятся.'], ['Структура и дизайн', 'Вы видите сайт до разработки.'], ['Разработка и наполнение', 'Тексты, изображения, формы.'], ['Запуск', 'Домен, хостинг, подключение заявок, правки.']],
      prices: [['Лендинг', 250], ['Сайт компании', 550], ['Сайт на нескольких языках', 750], ['ИИ-помощник на сайт', 190], ['Доработка сайта', 60]],
      faq: [['Сколько стоит лендинг?', 'От $250. Сайт компании с несколькими разделами — от $550, на нескольких языках — от $750.'], ['Сколько времени занимает?', 'Лендинг — около 1–2 недель, сайт компании — 2–5 недель в зависимости от наполнения.'], ['Куда приходят заявки?', 'Куда удобно: на почту, в Telegram, WhatsApp или сразу в вашу CRM.'], ['Тексты пишете вы?', 'Да, можем написать тексты и подготовить изображения или работать с вашими.']],
    },
  },
  {
    slug: 'chatbots', img: '/media/s/ai-2560.webp', kind: 'bot',
    en: {
      title: 'Chatbots and AI assistants for WhatsApp, Telegram, Avito and websites | VERGHÉTHORN',
      desc: 'A bot that answers your clients 24/7, takes requests and passes them to you — in Telegram, WhatsApp, on Avito or your website. Simple bots from $120, AI assistants from $400.',
      name: 'Chatbots and AI assistants',
      h1: 'An assistant that answers your clients day and night',
      lead: 'Answers questions about prices and services, takes requests and sends them to you — in Telegram, WhatsApp, on Avito or your website. When it doesn’t know, it hands the chat to a person.',
      facts: [['Simple bot', 'from $120'], ['AI assistant', 'from $400'], ['Channels', 'Telegram, WhatsApp, Avito, website'], ['Support', 'from $40 / month'], ['Example', 'our own Avito assistant']],
      sections: [
        { h: 'What it does', list: ['Answers frequent questions using your prices, terms and services', 'Takes requests, bookings and orders', 'Sends the request to you: Telegram, email or CRM', 'Understands normal language, not only buttons', 'Hands the conversation to a manager when needed', 'Reports: views, contacts and chats every few days (for Avito)'] },
        { h: 'Our own example: assistant for Avito', p: ['We run this for our own Avito account: a client writes in the Avito chat → within seconds the owner gets the message and a ready reply in Telegram with “Send / Edit / Skip” buttons; if the owner hasn’t answered in 12 minutes, the client gets a short “received, will reply shortly”; every three days the owner gets a report on each listing with suggestions. Built on the official Avito API.'] },
        { h: 'About WhatsApp', p: ['WhatsApp for business works through the official WhatsApp Business API; its fees are paid separately to the provider. Telegram and website bots have no such fee.'] },
      ],
      steps: [['Questions', 'We collect what your clients ask most.'], ['Script and knowledge base', 'Prices, terms, rules for hand-off.'], ['Test run', 'You chat with the bot yourself.'], ['Launch', 'Then tuning by real conversations.']],
      prices: [['Simple bot: buttons and requests', 120], ['AI assistant with a knowledge base', 400], ['Website bot', 190], ['Bot integration with CRM', 120], ['Monthly support', 40]],
      faq: [['How much does a chatbot cost?', 'A simple bot with buttons and requests — from $120; an AI assistant with a knowledge base — from $400.'], ['Can it work on Avito?', 'Yes, through the official Avito API: answers in Avito chats, notifications in Telegram, reports.'], ['What if the bot answers wrongly?', 'We set clear rules; for unknown questions it says it will check and passes the chat to a person. You can also approve every reply before it is sent.'], ['Are there monthly costs?', 'The AI usage costs a few roubles per reply; support from $40 a month is optional.']],
    },
    ru: {
      title: 'Чат-боты и ИИ-ассистенты для WhatsApp, Telegram, Авито и сайта | VERGHÉTHORN',
      desc: 'Бот, который отвечает клиентам 24/7, принимает заявки и передаёт их вам — в Telegram, WhatsApp, на Авито или сайте. Простой бот от $120, ИИ-ассистент от $400.',
      name: 'Чат-боты и ИИ-ассистенты',
      h1: 'Ассистент, который отвечает вашим клиентам днём и ночью',
      lead: 'Отвечает на вопросы о ценах и услугах, принимает заявки и передаёт их вам — в Telegram, WhatsApp, на Авито или сайте. Не знает ответа — передаёт диалог человеку.',
      facts: [['Простой бот', 'от $120'], ['ИИ-ассистент', 'от $400'], ['Каналы', 'Telegram, WhatsApp, Авито, сайт'], ['Сопровождение', 'от $40 в месяц'], ['Пример', 'наш собственный ассистент для Авито']],
      sections: [
        { h: 'Что умеет', list: ['Отвечает на частые вопросы по вашим ценам, условиям и услугам', 'Принимает заявки, записи и заказы', 'Передаёт заявку вам: в Telegram, на почту или в CRM', 'Понимает обычную речь клиента, а не только кнопки', 'Передаёт диалог менеджеру, когда нужно', 'Присылает отчёты: просмотры, контакты и чаты каждые несколько дней (для Авито)'] },
        { h: 'Наш собственный пример: ассистент для Авито', p: ['Мы используем его на своём аккаунте Авито: клиент пишет в чат Авито → через несколько секунд владельцу в Telegram приходит сообщение и готовый ответ с кнопками «Отправить / Исправить / Пропустить»; если владелец не ответил за 12 минут, клиент получает короткое «получил, отвечу в ближайшее время»; раз в три дня приходит отчёт по каждому объявлению с советами, что улучшить. Работает через официальный API Авито.'] },
        { h: 'Про WhatsApp', p: ['WhatsApp для бизнеса подключается через официальный WhatsApp Business API; его оплата — отдельно, по тарифу провайдера. У ботов в Telegram и на сайте такой платы нет.'] },
      ],
      steps: [['Вопросы клиентов', 'Собираем, что у вас спрашивают чаще всего.'], ['Сценарий и база знаний', 'Цены, условия, правила передачи человеку.'], ['Тестовый запуск', 'Вы сами переписываетесь с ботом.'], ['Запуск', 'Дальше — доработка по реальным диалогам.']],
      prices: [['Простой бот: кнопки и заявки', 120], ['ИИ-ассистент с базой знаний', 400], ['Бот для сайта', 190], ['Интеграция бота с CRM', 120], ['Сопровождение, в месяц', 40]],
      faq: [['Сколько стоит чат-бот?', 'Простой бот с кнопками и заявками — от $120, ИИ-ассистент с базой знаний — от $400.'], ['Может работать на Авито?', 'Да, через официальный API Авито: ответы в чатах Авито, уведомления в Telegram, отчёты.'], ['Что если бот ответит неправильно?', 'Задаём чёткие правила; на неизвестные вопросы он отвечает, что уточнит, и передаёт диалог человеку. Можно утверждать каждый ответ перед отправкой.'], ['Есть ежемесячные расходы?', 'Работа ИИ стоит несколько рублей за ответ; сопровождение от $40 в месяц — по желанию.']],
    },
  },
];

export const CASE = {
  slug: 'cases/hermes-crm', img: ['crm-1', 'crm-2', 'crm-3'],
  en: {
    title: 'Case: Hermes CRM — a bilingual CRM for China–Russia trade | VERGHÉTHORN',
    desc: 'How we built a Russian–Chinese CRM for a supplier from Foshan and its partner in Russia: requests, costings, deals, money, loans, reconciliation and five roles.',
    h1: 'Hermes CRM: a CRM for trade between China and Russia',
    lead: 'A Chinese supplier and its partner in Russia used to run requests, costings and money through chats and spreadsheets. We replaced that with one system in two languages.',
    facts: [['Client', 'supplier from Foshan (China) and partner in Russia'], ['Type', 'custom CRM, web application'], ['Languages', 'Russian and Chinese'], ['Roles', 'director, assistant, managers, accountant, partner'], ['Status', 'working version, rollout with the client']],
    sections: [
      { h: 'Task', p: ['Replace chats and spreadsheets: who calculates a request, at which rate, how much money the partner holds, when the goods arrive and who is responsible for what.'] },
      { h: 'Solution', list: ['Requests: new / in progress / done, a task to a colleague in one click, a form with questions per direction', 'Costing → director’s check → partner’s costing → quote to the client', 'Deals with stages and balance; a live deal map with arcs from Foshan', 'Money: currencies, money held by the partner, loans with schedules and contracts, reconciliation statement', 'Central Bank rates loaded every morning and compared with the partner’s purchase rate', 'Office: the team with photos, workload and tasks', 'Russian and Chinese interface, a separate mobile layout'] },
      { h: 'How it is built', p: ['React and TypeScript on a Supabase database. Row-level security; every change goes through server functions that check the role; daily rate loading; contract storage. Financial records are never deleted — only cancelled with a reason.'] },
      { h: 'Result', p: ['The director sees all requests, deals and money in one place; the Russian partner and the Chinese team work in their own languages with the same numbers; rates and costings stop living in chat messages.'] },
    ],
  },
  ru: {
    title: 'Кейс: Hermes CRM — двуязычная CRM для торговли Китай — Россия | VERGHÉTHORN',
    desc: 'Как мы сделали русско-китайскую CRM для поставщика из Фошаня и его партнёра в России: заявки, расчёты, сделки, деньги, займы, акт сверки и пять ролей.',
    h1: 'Hermes CRM: CRM для торговли между Китаем и Россией',
    lead: 'Китайский поставщик и его партнёр в России вели заявки, расчёты и деньги в чатах и таблицах. Мы заменили это одной системой на двух языках.',
    facts: [['Заказчик', 'поставщик из Фошаня (Китай) и партнёр в России'], ['Тип', 'индивидуальная CRM, веб-приложение'], ['Языки', 'русский и китайский'], ['Роли', 'директор, помощник, менеджеры, бухгалтер, партнёр'], ['Статус', 'рабочая версия, внедрение у заказчика']],
    sections: [
      { h: 'Задача', p: ['Заменить переписку и таблицы: кто считает заявку, по какому курсу, сколько денег у партнёра, когда что придёт и кто за что отвечает.'] },
      { h: 'Решение', list: ['Заявки: новые / в работе / отработанные, поручение коллеге в один клик, форма с вопросами по направлению', 'Расчёт → проверка директора → расчёт партнёра → КП клиенту', 'Сделки с этапами и балансом; живая карта сделок с дугами из Фошаня', 'Деньги: валюты, деньги у партнёра, займы с графиком и договорами, акт сверки', 'Курсы ЦБ загружаются каждое утро и сравниваются с курсом покупки партнёра', 'Офис: команда с фото, нагрузкой и поручениями', 'Русский и китайский интерфейс, отдельная мобильная раскладка'] },
      { h: 'Как устроено', p: ['React и TypeScript на базе Supabase. Права доступа на уровне строк; любое изменение — через серверные функции с проверкой роли; ежедневная загрузка курсов; хранилище договоров. Финансовые записи не удаляются — только отменяются с причиной.'] },
      { h: 'Результат', p: ['Директор видит все заявки, сделки и деньги в одном месте; партнёр в России и китайская команда работают каждый на своём языке с одними и теми же цифрами; курсы и расчёты больше не живут в сообщениях чатов.'] },
    ],
  },
};
