// All site copy (English). Edit text here and run `node tools/build.mjs`.

export const SITE = {
  url: 'https://verghethorn.com',
  email: 'hello@verghethorn.com',
  // search-engine ownership codes (Google Search Console, Yandex Webmaster, Bing Webmaster)
  verify: { google: '', yandex: '0e9df34121548a99', bing: '43C67FDD5834467CDB0D295C3CC069F1' },
  // the only public contact is email; other channels can be added here: { id: { name, handle, href, color } }
  social: {},
};

export const L = {
  title: 'VERGHÉTHORN — AI Cinema, Commercials and AI Agents',
  desc: 'VERGHÉTHORN creates films, brand commercials and AI agents. Cinema, created with AI.',
  skip: 'Skip to content', soundOn: 'Sound on', soundOff: 'Sound off', menu: 'Menu', close: 'Close',
  nav: [['/portfolio/', 'Portfolio'], ['#films', 'Films'], ['#commercials', 'Commercials'], ['#agents', 'AI Agents'], ['#collab', 'Collaborations'], ['#lineup', 'Services'], ['#contact', 'Contact']],
  reels: { label: 'Reels', pick: 'Choose a reel', items: [['show', 'Showreel', 'reel'], ['films', 'Films', 's-films'], ['ads', 'Commercials', 's-ads'], ['worlds', 'Worlds', 'c-stars']] },
  ribbon: ['Now taking projects for 2027.', 'Start a conversation'],

  hero: { h1: 'AI Cinema', sub: 'Films and commercials for brands.<br>Created with AI.', a: 'Watch the reel', b: 'Start a project' },
  agents: { h2: 'AI Agents', sub: 'Chat, voice and video. Always on.', a: 'Talk to the agent', b: 'Request a demo',
    chat: { type: 'Message the agent…', send: 'Send', call: 'Talk to the agent', end: 'End the call',
      t: { connecting: 'Connecting…', listening: 'Listening…', speaking: 'Speaking…', online: 'AI agent · online', ended: 'Call ended · AI agent', mic: 'Microphone access is off — you can type to me instead.', busy: 'The live agent is resting right now. Write to us by email — the director replies personally, usually within an hour.', mailBtn: 'Write an email', hello: 'Hi! I’m the VERGHÉTHORN agent. Connecting you now — when you hear me, just speak. Or type below.' },
      name: 'VERGHÉTHORN Agent', status: 'AI agent · online', live: 'Live', alt: 'The VERGHÉTHORN AI agent: a figure in a dark suit with a black helmet and a glowing blue visor',
      msgs: [['u', 'Can you make a 30-second film for my coffee brand?'], ['a', 'Of course. Tell me about your brand and your audience — I’ll prepare a concept.'], ['u', 'Perfect. Let’s talk.']] } },
  ads: { h2: 'Commercials', sub: 'Make your brand unforgettable.', a: 'Learn more', b: 'Start a project' },
  tiles: [
    ['films', 'dark', 's-films', 'Films', 'Any world. Any era. Any light.'],
    ['collab', 'dark', 's-collab', 'Collaborations', 'Your brand inside our stories.'],
    ['design', 'light', 'p-pottery', 'Product design', 'From first sketch to production.'],
    ['nature', 'light', 's-nature', 'Nature & travel', 'Every place on Earth. And beyond.'],
  ],
  tileA: 'Learn more', tileB: 'Start a project',

  know: { h2: 'Get to know VERGHÉTHORN.', items: [
    ['c-stars', 'Worlds', 'Any world. No set.', '', ['Deserts, oceans, mountain tops, other planets — every location is created for the story, not found and rented.', 'No travel, no permits, no weather to wait for.'], '/films/'],
    ['c-fire', 'Emotion', 'Pictures you can feel.', '', ['Technology is only the tool. A film works when it moves someone.', 'Every shot is chosen for what it makes the viewer feel — then cut, scored and coloured like cinema.'], '/films/'],
    ['c-forest', 'Atmosphere', 'Light, fog and rain — directed.', '', ['Golden hour that lasts as long as the scene needs. Fog that rolls in on cue. Rain only where the story asks for it.'], '/films/'],
    ['c-ink', 'Colour', 'Every frame, graded like cinema.', '', ['Colour carries mood and brand. Every film is graded shot by shot — including your brand palette for commercials.'], '/commercials/'],
    ['c-smoke', 'Detail', 'Crafted to the last frame.', '', ['Every shot is generated, reviewed and refined until it is right — then edited, scored and finished by hand.'], '/films/'],
  ] },

  lineup: { h2: 'Explore the services.', items: [
    ['s-films', 'Film', 'Short films and series', ['Script and characters', 'AI-generated scenes', 'Sound and colour']],
    ['s-ads', 'Commercial', 'Campaigns for brands', ['Concept and storyboard', 'TV, web and social', 'Product scenes']],
    ['p-pottery', 'Product design', 'From idea to production', ['Concept and 3D', 'Photoreal renders', 'Launch film']],
    ['agent', 'AI Agent', 'Assistants for brands', ['Answers 24/7', 'Your tone of voice', 'Web and messengers']],
  ], a: 'Learn more', b: 'Request' },

  why: { h2: 'Why VERGHÉTHORN.', items: [
    ['✦', 'A direct line to the director.', 'You talk to the person who makes your film.'],
    ['◐', 'Style frames first.', 'See the look of your film before production starts.'],
    ['▭', 'Ready for every screen.', 'Cinema, TV, web, vertical — one project, every format.'],
  ] },

  contact: { h2: 'Let’s create together.', sub: 'Films, commercials, AI agents and collaborations.', emailName: 'Email' },

  footNote: 'Demo footage, music and sound effects on this site: Mixkit. Brand names in examples are fictional.',
  footCols: [['Create', [['films', 'Films'], ['commercials', 'Advertising'], ['youtube', 'YouTube content']]], ['Build', [['websites', 'Websites'], ['apps', 'Apps'], ['crm', 'CRM systems'], ['chatbots', 'Chatbots']]], ['Brands', [['agents', 'AI Agents'], ['design', 'Product design'], ['collab', 'Collaborations']]]],
  ui: { home: 'Home', back: 'Back', details: 'Details', prev: 'Previous', next: 'Next', more: 'More about', contact: 'Contact', start: 'Start a project', rights: 'All rights reserved.', main: 'Main', about: 'About', homeLabel: 'VERGHÉTHORN home', lang: 'Language', sections: 'Sections' },
  notFound: { title: 'Page not found — VERGHÉTHORN', h1: 'Wrong scene.', text: 'This page doesn’t exist.', home: 'Back to the start' },
  moved: 'This page has moved.',
};

// ---------- Films page (Apple-style product page) ----------
export const FILMS = {
  slug: 'films', kind: 'films', heroMedia: 'img:/media/s/films-2560.webp', endMedia: 'c-stars', reel: 'films',
  title: 'VERGHÉTHORN Films — AI short films and series',
  desc: 'Original short films and series created with AI and directed like cinema. Any world, any era, any light.',
  name: 'Films for brands',
  local: [['#overview', 'Overview'], ['#how', 'How it works'], ['#faq', 'FAQ']],
  cta: 'Start a project',
  hero: { eyebrow: 'VERGHÉTHORN Films', h1: 'Any world.<br>Any era.<br>Any light.', sub: 'Original short films and series — created with AI, directed like cinema.', a: 'Watch the film reel', b: 'Start a project' },
  statement: 'Every frame is written, directed and finished by a filmmaker. AI is the camera.',
  highlights: { h2: 'Get to know VERGHÉTHORN Films.', items: [
    ['c-stars', 'Worlds', 'Any world.<br>No set.', 'Any world. No set.', ['Deserts, oceans, mountain tops, other planets — every location is created for your story, not found and rented.', 'No travel, no permits, no weather to wait for. The world of the film is designed once and stays consistent in every shot.']],
    ['s-nature', 'Scale', 'Shots that used<br>to need a crew.', 'Shots that used to need a crew.', ['Aerial views, wide landscapes, crowds and journeys — the kind of shots that once needed helicopters, crews and weeks of travel.', 'Here they are generated, reviewed and regenerated until they serve the story.']],
    ['c-forest', 'Atmosphere', 'Light, fog and rain —<br>directed.', 'Light, fog and rain — directed.', ['Golden hour that lasts as long as the scene needs. Fog that rolls in on cue. Rain only where the story asks for it.', 'Atmosphere is not luck anymore. It is a decision.']],
    ['c-fire', 'Emotion', 'Pictures you<br>can feel.', 'Pictures you can feel.', ['Technology is only the tool. A film works when it moves someone.', 'Every shot is chosen for what it makes the viewer feel — then cut, scored and coloured with the same care as cinema.']],
    ['s-collab', 'Cities', 'Every city.<br>Any hour.', 'Every city. Any hour.', ['Night trains, empty streets at dawn, rooftops above the lights — cities that feel real, at the exact hour your story needs.']],
  ] },
  how: { h2: 'How it works.', sub: 'From one sentence to a finished film.', steps: [
    ['Idea', 'Tell us the story, the feeling or simply a sentence. That is enough to start.'],
    ['Script & look', 'A script and style frames — you see the look of your film before production starts.'],
    ['AI production', 'Every shot is generated, reviewed and refined until it serves the story.'],
    ['Final cut', 'Edit, voice, music, sound design and colour. Delivered for every screen.'],
  ] },
  get: { h2: 'What you get.', items: [
    ['A finished film', 'Edited, scored and colour-graded — ready to premiere.'],
    ['Every format', 'Cinema and YouTube 16:9, Reels and TikTok 9:16, square 1:1.'],
    ['Style frames first', 'You approve the look before the film is made.'],
    ['A direct line to the director', 'You talk to the person who makes your film.'],
  ] },
  faq: { h2: 'Questions? Answers.', items: [
    ['How long does a film take?', 'It depends on the length and the story. After a short conversation the director proposes a timeline for your project.'],
    ['How much does it cost?', 'Every film is quoted individually. Start a project and you will receive a personal proposal.'],
    ['What do you need from me?', 'An idea, a feeling or a brief. Even one sentence is enough to begin — the rest we shape together.'],
    ['Is everything made by AI?', 'AI generates the footage. The story, direction, edit, sound and colour are made by a filmmaker.'],
  ] },
  end: { h2: 'Let’s make<br>your film.', a: 'Start a project', b: 'Write an email' },
};

// ---------- Start a project (the “Buy” flow) ----------
export const START = {
  title: 'Start a project — VERGHÉTHORN',
  desc: 'Tell VERGHÉTHORN about your film, commercial, product or AI agent. A few quick steps — the director replies personally.',
  h1: 'Start a project.',
  sub: 'A few quick questions. The director replies personally.',
  steps: [
    { id: 'kind', h: 'What would you like to create?', opts: [['websites', 'Website', 'Landing page or company site'], ['apps', 'App', 'iPhone, Android or browser'], ['crm', 'CRM system', 'Built around your business'], ['films', 'Film', 'Short film or series'], ['youtube', 'YouTube content', 'Videos, Shorts, thumbnails'], ['commercials', 'Advertising', 'Campaign for a brand'], ['design', 'Product design', 'From idea to production'], ['agents', 'AI agent', 'Assistant for your brand'], ['collab', 'Collaboration', 'Your brand in our story'], ['nature', 'Nature & travel', 'Places, landscapes, journeys']] },
    { id: 'length', h: 'How long should it be?', opts: [['15–30 seconds'], ['30–60 seconds'], ['1–5 minutes'], ['Longer'], ['Not sure yet'], ['Not a video']] },
    { id: 'when', h: 'When do you need it?', opts: [['As soon as possible'], ['Within a month'], ['Within 3 months'], ['No rush']] },
  ],
  idea: { h: 'Tell us about your idea.', ph: 'A few sentences about the story, the brand, the feeling you want…' },
  you: { h: 'How can we reach you?', name: 'Your name', contact: 'Your email or phone' },
  send: 'Send request', sending: 'Sending…', note: 'Your request goes straight to the director. No account needed.',
  done: { h: 'Thank you. Your request is sent.', p: 'The director will read it and reply to you personally.', home: 'Back to VERGHÉTHORN' },
  fail: { h: 'Almost there.', p: 'We couldn’t send your request automatically. Open your email app with the request ready, or copy it and send it to hello@verghethorn.com.', mail: 'Open email', copy: 'Copy request', copied: 'Copied' },
  need: 'Please choose what you would like to create and leave a way to reach you.',
  subject: '⭐ New request',
};

// ---------- the other directions (same product-page template as Films) ----------
const local = [['#overview', 'Overview'], ['#how', 'How it works'], ['#faq', 'FAQ']];
const priceQ = ['How much does it cost?', 'Every project is quoted individually. Start a project and you will receive a personal proposal.'];

export const COMMERCIALS = {
  slug: 'commercials', kind: 'commercials', heroMedia: 'img:/media/s/ads-2560.webp', endMedia: 'img:/media/s/ads-product.webp', reel: 'ads', name: 'Advertising', local, cta: 'Start a project',
  title: '', desc: '',
  hero: { eyebrow: 'VERGHÉTHORN Advertising', h1: 'Advertising people<br>remember.', sub: 'Campaigns for brands and companies: the idea, the video and the visuals from one team.', a: 'Watch the ad reel', b: 'Start a project' },
  statement: 'A good ad says one thing clearly, looks like your brand and gives people a reason to choose you.',
  highlights: { h2: 'Get to know VERGHÉTHORN Commercials.', items: [
    ['s-ads', 'Product', 'The product<br>is the hero.', 'The product is the hero.', ['Macro shots, slow motion, perfect light — the product shown the way it deserves, without a studio day.', 'Every angle can be explored before the final cut is chosen.']],
    ['c-ink', 'Colour', 'Your brand colours,<br>in motion.', 'Your brand colours, in motion.', ['Your palette is built into every frame — from the first style frame to the final grade.']],
    ['c-smoke', 'Mood', 'A feeling people<br>remember.', 'A feeling people remember.', ['A commercial is remembered for how it feels. We design the mood first, then the shots.']],
    ['s-collab', 'Places', 'Any city.<br>Any season.', 'Any city. Any season.', ['A night city, a winter street, a summer coast — the right location for your campaign, without travel.']],
    ['c-fire', 'Energy', 'Moments that<br>stop the scroll.', 'Moments that stop the scroll.', ['The first second decides everything on social. Every version is cut to catch the eye — and hold it.']],
  ] },
  how: { h2: 'How it works.', sub: 'From brief to campaign.', steps: [
    ['Brief', 'You tell us about the product, the buyers and the goal: a launch, sales or a new image.'],
    ['Idea', 'We propose the main idea, the line and style frames. You approve them before production.'],
    ['Production', 'We make the video and the visuals: AI footage, your own photos and video, graphics, voice, music and colour.'],
    ['Every format', 'You get files in the right sizes for TV, social media, websites and outdoor screens.'],
  ] },
  get: { h2: 'What we make.', items: [
    ['Commercials', 'Video ads for TV, YouTube and websites, from a few seconds to a full story.'],
    ['Social media ads', 'Vertical videos and visuals for Instagram, TikTok and YouTube Shorts, with a clear first second.'],
    ['Product visuals', 'Your product as the hero: light, detail and mood for ads, online shops and presentations.'],
    ['Billboards and outdoor screens', 'Key visuals and short videos that people understand at a glance from the street.'],
    ['Launch campaigns', 'One idea carried through video, social media, the website and outdoor advertising.'],
    ['Other languages and markets', 'Versions of one campaign in English, Arabic and other languages, with text and voice adapted.'],
  ] },
  faq: { h2: 'Questions? Answers.', items: [
    ['Do you work with small companies?', 'Yes. You can start with one video or a set of visuals and grow it into a campaign later.'],
    ['How much does it cost?', 'It depends on the length, the number of formats and versions. After a short brief you get a fixed quote.'],
    ['How long does it take?', 'It depends on the scope. You get a schedule together with the quote, before the work starts.'],
    ['Can you use our real product?', 'Yes. Send photos, video or a 3D model, and we build the ad around it. Your logo and packaging stay exactly as they are.'],
    ['Do you place the ads as well?', 'We create the advertising and prepare the files for each platform. Placement and the media budget stay with you or your agency.'],
    ['Do you guarantee sales?', 'No, and nobody honestly can. We can give you a clear idea, strong visuals and several versions to test, so you see which one works better.'],
  ] },
  end: { h2: 'Let’s create<br>your campaign.', a: 'Start a project', b: 'Write an email' },
};

export const AGENTS = {
  slug: 'ai-agents', kind: 'agents', heroMedia: 'img:/media/s/ai-2560.webp', endMedia: 'img:/media/agent-call.webp', reel: null, name: 'AI Agents', local, cta: 'Request a demo',
  title: 'VERGHÉTHORN AI Agents — assistants for your brand',
  desc: 'AI agents for brands: chat, voice and video. Answers your clients 24/7 in your tone of voice, in any language.',
  hero: { eyebrow: 'VERGHÉTHORN AI Agents', h1: 'Your brand.<br>Always on.', sub: 'AI agents that talk to your clients — in chat, by voice and on video.', a: 'How it works', aHref: '#how', b: 'Request a demo' },
  statement: 'Your clients have questions at midnight. Your agent is there — calm, polite, in their language.',
  highlights: { h2: 'Get to know VERGHÉTHORN AI Agents.', items: [
    ['img:/media/agent-card.webp', 'Always on', 'Day and night.<br>Every day.', 'Day and night. Every day.', ['The agent answers clients at any hour — on your website, in messengers, by voice.', 'When a question needs a human, it invites the client to contact you directly.']],
    ['img:/media/agent-call.webp', 'Voice & video', 'It talks.<br>Like a person.', 'It talks. Like a person.', ['A natural voice, a face if you want one, and answers in real time — not a menu of buttons.']],
    ['c-stars', 'Languages', 'Every language<br>your clients speak.', 'Every language your clients speak.', ['The agent starts in your main language and switches when a client speaks another one — Arabic, Spanish, Japanese and more.']],
    ['c-smoke', 'Your tone', 'Your voice.<br>Your rules.', 'Your voice. Your rules.', ['It speaks in your brand’s tone and follows your rules — for example, it never discusses prices and sends those questions to you.']],
  ] },
  how: { h2: 'How it works.', sub: 'From your knowledge to a working agent.', steps: [
    ['Your brand', 'Tell us what the agent should know, say and never say.'],
    ['Character & voice', 'We design its look, voice and manner — like a character in a film.'],
    ['Launch', 'The agent goes live on your website or in your messengers.'],
    ['Tuning', 'We review real conversations and refine the agent.'],
  ] },
  get: { h2: 'What you get.', items: [
    ['A working AI agent', 'Chat and voice, on your website or in messengers.'],
    ['Your character', 'A look and a voice designed for your brand.'],
    ['Many languages', 'It answers clients in the language they use.'],
    ['Clear rules', 'It knows what to say — and when to hand over to you.'],
  ] },
  faq: { h2: 'Questions? Answers.', items: [
    ['Can I try an agent first?', 'Yes — we set up a short demo for your brand before the full launch.'],
    priceQ,
    ['Where can the agent work?', 'On your website, and depending on the project, in messengers or on the phone.'],
    ['What if the agent does not know the answer?', 'It says so politely and invites the client to contact you directly.'],
  ] },
  end: { h2: 'Let’s build<br>your agent.', a: 'Request a demo', b: 'Write an email' },
};

export const COLLAB = {
  slug: 'collaborations', kind: 'collab', heroMedia: 'img:/media/s/studio-2560.webp', endMedia: 's-nature', reel: 'worlds', name: 'Collaborations', local, cta: 'Start a project',
  title: 'VERGHÉTHORN Collaborations — your brand inside our stories',
  desc: 'Brand collaborations with VERGHÉTHORN: your brand becomes part of an original AI film, created together.',
  hero: { eyebrow: 'VERGHÉTHORN Collaborations', h1: 'Your brand.<br>Inside the story.', sub: 'Original films where your brand is part of the story — created together.', a: 'Watch the reel', b: 'Start a project' },
  statement: 'The best placement is not an ad break. It is a moment inside a story people want to watch.',
  highlights: { h2: 'Get to know VERGHÉTHORN Collaborations.', items: [
    ['c-stars', 'Story first', 'A story people<br>want to watch.', 'A story people want to watch.', ['We start with a story worth watching — then find the natural place for your brand inside it.']],
    ['s-collab', 'Natural fit', 'In the story.<br>Not on top of it.', 'In the story. Not on top of it.', ['Your product, your place or your values become part of the plot — never a logo pasted in the corner.']],
    ['s-nature', 'Worlds', 'Worlds built<br>around your brand.', 'Worlds built around your brand.', ['From a mountain journey to a night city — the world of the film is designed to feel like your brand.']],
    ['c-fire', 'Emotion', 'Remembered<br>for the feeling.', 'Remembered for the feeling.', ['People share films that move them. Your brand travels with that feeling.']],
  ] },
  how: { h2: 'How it works.', sub: 'From an idea to a shared premiere.', steps: [
    ['Meet', 'Tell us about your brand, your values and your audience.'],
    ['Story', 'We propose a story with a natural role for your brand.'],
    ['Production', 'The film is created with AI and directed like cinema.'],
    ['Premiere', 'A launch on our channels and yours.'],
  ] },
  get: { h2: 'What you get.', items: [
    ['An original film', 'A finished story with your brand inside it.'],
    ['Every format', 'Versions for YouTube, Reels, TikTok and your website.'],
    ['Story approval', 'You approve the story and the look before production.'],
    ['A direct line to the director', 'You work with the person who makes the film.'],
  ] },
  faq: { h2: 'Questions? Answers.', items: [
    ['How is a collaboration different from a commercial?', 'A commercial is about your product. A collaboration is a story people watch for itself — with your brand naturally inside it.'],
    priceQ,
    ['Do we approve the story?', 'Yes. You see the story and the style frames before production starts.'],
    ['Where will the film be published?', 'On VERGHÉTHORN channels and on yours — we plan the premiere together.'],
  ] },
  end: { h2: 'Let’s create<br>together.', a: 'Start a project', b: 'Write an email' },
};

export const DESIGN = {
  slug: 'product-design', kind: 'design', heroMedia: 'img:/media/s/design-2560.webp', endMedia: 'c-ink', reel: 'ads', name: 'Product design', local, cta: 'Start a project',
  title: 'VERGHÉTHORN Product design — from idea to production',
  desc: 'Product design with AI: concept, 3D, photoreal renders and a launch film — from the first sketch to production.',
  hero: { eyebrow: 'VERGHÉTHORN Product design', h1: 'From first sketch<br>to production.', sub: 'A teapot, a pair of shoes, a lamp — designed with AI, ready for production. And for the camera.', a: 'Watch the reel', b: 'Start a project' },
  statement: 'A great product is designed twice: once to be made, and once to be seen.',
  highlights: { h2: 'Get to know VERGHÉTHORN Product design.', items: [
    ['c-ink', 'Concept', 'Hundreds of ideas.<br>One direction.', 'Hundreds of ideas. One direction.', ['AI lets us explore many directions quickly — then we choose and refine the one that is right.']],
    ['p-pottery', 'Material', 'Form, colour<br>and material.', 'Form, colour and material.', ['Glaze, leather, metal, glass — every material is explored before anything is made.']],
    ['c-smoke', 'Renders', 'See it before<br>it exists.', 'See it before it exists.', ['Photoreal renders show the product from every angle, ready for presentations and pre-orders.']],
    ['s-ads', 'Launch', 'A launch film,<br>included in the vision.', 'A launch film, included in the vision.', ['When the product is ready, we can make the film that introduces it to the world.']],
  ] },
  how: { h2: 'How it works.', sub: 'From an idea to something real.', steps: [
    ['Idea', 'Tell us what the product is, who it is for and how it should feel.'],
    ['Concepts', 'Directions in sketches and AI images — you choose the one to develop.'],
    ['3D & renders', 'A 3D model and photoreal renders, refined with you.'],
    ['Production', 'Files prepared for production — and a launch film if you need one.'],
  ] },
  get: { h2: 'What you get.', items: [
    ['A product concept', 'A clear design direction you can build on.'],
    ['3D and renders', 'Photoreal images from every angle.'],
    ['Production-ready files', 'Prepared together with your manufacturer.'],
    ['A launch film', 'Optional — the film that introduces your product.'],
  ] },
  faq: { h2: 'Questions? Answers.', items: [
    ['What kinds of products do you design?', 'Objects people use and love — tableware, shoes, lamps, accessories and more.'],
    priceQ,
    ['Do you work with manufacturers?', 'Yes. Files are prepared together with your manufacturer for production.'],
    ['Can you also make the launch film?', 'Yes — product design and the launch film can be one project.'],
  ] },
  end: { h2: 'Let’s design<br>your product.', a: 'Start a project', b: 'Write an email' },
};


// ---------- SEO: search titles, descriptions and a calm text block per page ----------
L.title = 'VERGHÉTHORN — Digital Studio: Websites, Apps, CRM, Films & YouTube';
L.desc = 'Digital studio VERGHÉTHORN: websites, mobile apps, custom CRM systems, films, YouTube content and AI assistants for business. Worldwide.';
L.ui.articles = 'Articles';
L.seo = { h: 'One studio for technology and film.', p: [
  'VERGHÉTHORN builds websites, mobile apps, CRM systems and AI assistants — and produces films, ads and YouTube content. Code, words and pictures are made by one team.',
  'Come with a finished brief or just an idea: a website for your company, an app for your clients, a system for your sales team or a film about your brand. We work remotely with people and companies worldwide, under contract, with prices in US dollars.',
] };
FILMS.title = 'Short Films & Brand Films — Film Production with AI | VERGHÉTHORN';
FILMS.desc = 'Short films, brand films and series — cinematic film production created with AI and directed like cinema. Script, characters, worlds, sound and colour.';
FILMS.seo = { h: 'Film production for brands and storytellers.', p: [
  'We produce short films, brand films and series: from the first idea and script to characters, locations, sound, music and colour grading. AI generates the footage; a director shapes every scene, so the result feels like cinema, not like a template.',
  'A brand film tells who you are without selling directly. A short film can launch a channel, a campaign or a festival run. Both are delivered in every format — 16:9 for cinema and YouTube, 9:16 for Reels and TikTok, 1:1 for feeds.',
] };
COMMERCIALS.title = 'Advertising for brands: commercials, social ads and visuals | VERGHÉTHORN';
COMMERCIALS.desc = 'Advertising for brands and companies: commercials, social media ads, product visuals and billboards. One idea, every format, in English, Arabic and other languages.';
COMMERCIALS.seo = { h: 'Advertising for brands and companies.', p: [
  'VERGHÉTHORN creates advertising for brands and companies: commercials, social media ads, product visuals and designs for billboards and outdoor screens. The idea, script, picture, sound and final files are made by one team, so the campaign looks the same everywhere.',
  'Part of the footage can be created with AI. It saves on studio days and travel and makes it easier to prepare several versions of one ad. A director checks every shot, so your product and your brand look right.',
] };
AGENTS.title = 'AI Agents for Business — Chat & Voice Assistants for Brands | VERGHÉTHORN';
AGENTS.desc = 'AI agents and AI assistants for business: a website chat and voice assistant that answers clients 24/7 in your brand’s tone, in many languages.';
AGENTS.seo = { h: 'AI assistants that represent your brand.', p: [
  'An AI agent is a virtual assistant for your business: it answers client questions on your website, by voice and in messengers, day and night. Unlike a simple chatbot, it holds a natural conversation, switches languages and follows your rules.',
  'We design the agent like a character — its look, voice and manner — and set clear boundaries: what it knows, what it never discusses, and when it hands the client over to you.',
] };
COLLAB.title = 'Brand Collaborations & Product Placement in Films | VERGHÉTHORN';
COLLAB.desc = 'Brand collaborations and branded content: your brand becomes part of an original film — natural product placement inside a story people want to watch.';
COLLAB.seo = { h: 'Branded content and product placement, done naturally.', p: [
  'A brand collaboration is branded content that people watch for the story: your product, place or values become part of an original film instead of an ad break. It is product placement that feels natural.',
  'We propose the story, you approve it, and the film premieres on VERGHÉTHORN channels and yours — with versions for YouTube, Reels, TikTok and your website.',
] };
DESIGN.title = 'Product Design, 3D Renders & Product Videos | VERGHÉTHORN';
DESIGN.desc = 'Product design from idea to production: concepts, 3D models, photoreal product renders and product launch videos — designed with AI.';
DESIGN.seo = { h: 'Product design, 3D visualisation and product videos.', p: [
  'We design physical products — tableware, shoes, lamps, accessories — from the first sketch to production files, with 3D models and photoreal renders you can use for presentations and pre-orders.',
  'When the product is ready, the same team can produce the product video or launch commercial, so the design and the way it is shown to the world belong together.',
] };
START.title = 'Start a Project — Commercial & Film Production | VERGHÉTHORN';
