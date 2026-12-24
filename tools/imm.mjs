// Immersive layer: top navigation and the home page slider. Content only — URLs and SEO stay in content*.mjs / biz.mjs.

export const NAV = {
  en: [['/websites/', 'Websites'], ['/apps/', 'Apps'], ['/crm/', 'CRM'], ['/commercials/', 'Ads'], ['/films/', 'Films'], ['/youtube/', 'YouTube'], ['/ai-agents/', 'AI'], ['/prices/', 'Prices']],
};

export const SLIDES = {
  en: {
    discover: 'Discover', all: 'Everything we make', prev: 'Previous', next: 'Next', cards: 'Show or hide the cards', write: 'Write an email',
    vid: { close: 'Close the video', on: 'Sound on', off: 'Sound off', full: 'Full screen' },
    s: [
      { id: 'studio', k: 'VERGHÉTHORN · Worldwide', t: ['Digital', 'studio'], p: 'Websites, apps, CRM systems, advertising, films and YouTube content for business — made by one team, from the brief to the launch.', href: '/about/', card: 'Our studio' },
      { id: 'web', k: 'Your business, online', t: ['Websites', 'that sell'], p: 'Landing pages and company websites in several languages — with a request form and an AI helper that answers visitors.', href: '/websites/', card: 'Websites' },
      { id: 'apps', k: 'iPhone, Android, browser', t: ['Mobile', '& web apps'], p: 'Ordering, booking, client accounts, team tools: from a clickable prototype to the App Store and Google Play.', href: '/apps/', card: 'Apps' },
      { id: 'crm', k: 'Every deal in one place', t: ['CRM', 'systems'], p: 'Requests, deals, money, partners and reports in one system built around your business — on a computer and a phone.', href: '/crm/', card: 'CRM systems' },
      { id: 'ads', k: 'For brands and companies', t: ['Brand', 'advertising'], p: 'Commercials, product films, social ads and billboards: story, picture, music and sound from one team. The film here is our own ad idea for VYRΛ glasses.', href: '/commercials/', card: 'Advertising', vid: { name: 'VYRΛ', note: 'Concept ad for glasses by VERGHÉTHORN · Created with AI', wide: 'vyra', tall: 'vyra' } },
      { id: 'films', k: 'Big-screen stories for brands', t: ['Brand', 'films'], p: 'Brand films, short films and series made with AI — script, direction, picture, colour and sound at the level of the big screen.', href: '/films/', card: 'Films', vid: { name: 'ONE INVITATION', note: 'Concept film by VERGHÉTHORN · Created with AI', wide: 'one-invitation' } },
      { id: 'youtube', k: 'From idea to upload', t: ['YouTube', 'content'], p: 'Shows, explainers, Shorts, thumbnails and channel design. You get files ready to publish.', href: '/youtube/', card: 'YouTube', vid: { name: 'TODAY’S RULE', note: 'Our own animated series', wide: 'todays-rule', tall: 'todays-rule-tall' } },
      { id: 'ai', k: 'Answers your clients 24/7', t: ['AI', 'assistants'], p: 'An assistant with the voice of your brand: answers clients 24/7 on the website, in Telegram and WhatsApp — in any language.', href: '/ai-agents/', card: 'AI assistants' },
    ],
  },
};
