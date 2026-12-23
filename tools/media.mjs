// Creative services: /youtube/ and app development /apps/. English and Arabic side by side.
// Pictures are the studio's own concepts; no client names, no invented cases, no prices until agreed.
const ask = { en: ['Price', 'fixed quote after a short brief'], ar: ['السعر', 'عرض سعر ثابت بعد موجز قصير'] };

export const MEDIA = [
  {
    slug: 'youtube', img: '/media/s/youtube-2560.webp', kind: 'youtube',
    gal: [],
    en: {
      title: 'YouTube content production: videos, Shorts, thumbnails | VERGHÉTHORN', name: 'YouTube content',
      desc: 'Content for YouTube channels: ideas, scripts, videos, Shorts, thumbnails, voices and channel design. Worldwide.',
      h1: 'Content for your YouTube channel, from idea to upload',
      lead: 'We come up with the format, write scripts, make the videos and Shorts, and design the thumbnails and the channel. You get files ready to publish.',
      facts: [['Formats', 'long videos, Shorts, series'], ['Also', 'thumbnails, titles, channel design'], ['Languages', 'English, Arabic and others'], ask.en],
      sections: [
        { h: 'What we make', list: ['Shows and regular series for a company or expert channel', 'Story videos, explainers and top lists with a voice-over', 'Shorts, Reels and TikTok videos', 'Thumbnails, titles and descriptions', 'Channel design: banner, avatar, intro and end screen', 'Versions of your videos in other languages'] },
        { h: 'One idea, many formats', p: ['A long video gives you Shorts, posts and an article. We plan this from the start, so one story works on every platform instead of being made again each time.'] },
        { h: 'What we do not promise', p: ['Nobody can honestly guarantee views. We can give the channel a clear format, a strong first few seconds, good thumbnails and a steady schedule, then improve them using your channel’s statistics.'] },
      ],
      steps: [['Channel and audience', 'What the channel is about, who it is for and who it competes with.'], ['Format and first ideas', 'A repeatable format and a list of episodes.'], ['Pilot', 'One video with a thumbnail, so you can judge the style.'], ['Series', 'Regular videos on an agreed schedule.'], ['Review', 'We look at the numbers and adjust the next videos.']],
      faq: [['Can you start a channel from zero?', 'Yes: the idea, name, design, first videos and a plan for the next ones.'], ['Do I need to be on camera?', 'No. The channel can run on graphics, footage and a voice-over.'], ['Who owns the channel and the videos?', 'You do. The channel is in your account, and we hand over the finished files.'], ['Can I order just Shorts or thumbnails?', 'Yes. You can order a single part or the whole production.']],
    },
    ar: {
      title: 'إنتاج محتوى YouTube: فيديوهات وShorts وصور مصغّرة | VERGHÉTHORN', name: 'محتوى YouTube',
      desc: 'محتوى لقنوات YouTube: أفكار وسيناريوهات وفيديوهات وShorts وصور مصغّرة وأصوات وتصميم القناة. حول العالم.',
      h1: 'محتوى لقناتك على YouTube، من الفكرة إلى النشر',
      lead: 'نبتكر الفكرة ونكتب السيناريو وننتج الفيديوهات وShorts ونصمم الصور المصغّرة والقناة. تستلم ملفات جاهزة للنشر.',
      facts: [['الأشكال', 'فيديوهات طويلة، Shorts، مسلسلات'], ['أيضًا', 'صور مصغّرة وعناوين وتصميم القناة'], ['اللغات', 'العربية والإنجليزية وغيرهما'], ask.ar],
      sections: [
        { h: 'ماذا نصنع', list: ['برامج وسلاسل منتظمة لقناة شركة أو خبير', 'فيديوهات قصصية وشروحات وقوائم مع تعليق صوتي', 'فيديوهات Shorts وReels وTikTok', 'صور مصغّرة وعناوين وأوصاف', 'تصميم القناة: الغلاف والصورة والمقدمة والخاتمة', 'نسخ من فيديوهاتك بلغات أخرى'] },
        { h: 'فكرة واحدة وأشكال كثيرة', p: ['الفيديو الطويل يمنحك Shorts ومنشورات ومقالًا. نخطط لذلك من البداية، لتعمل القصة الواحدة على كل منصة بدل إعادة إنتاجها كل مرة.'] },
        { h: 'ما لا نعد به', p: ['لا أحد يستطيع بصدق أن يضمن عدد المشاهدات. ما نقدمه هو فكرة واضحة للقناة وثوانٍ أولى قوية وصور مصغّرة جيدة وجدول منتظم، ثم نحسّنها وفق إحصاءات قناتك.'] },
      ],
      steps: [['القناة والجمهور', 'موضوع القناة ولمن هي ومن ينافسها.'], ['الشكل والأفكار الأولى', 'شكل قابل للتكرار وقائمة حلقات.'], ['الحلقة التجريبية', 'فيديو واحد مع صورة مصغّرة لتحكم على الأسلوب.'], ['السلسلة', 'فيديوهات منتظمة وفق جدول متفق عليه.'], ['المراجعة', 'ننظر إلى الأرقام ونعدّل الفيديوهات التالية.']],
      faq: [['هل يمكنكم بدء قناة من الصفر؟', 'نعم: الفكرة والاسم والتصميم والفيديوهات الأولى وخطة لما بعدها.'], ['هل يجب أن أظهر أمام الكاميرا؟', 'لا. يمكن أن تعتمد القناة على الرسوم البيانية واللقطات والتعليق الصوتي.'], ['من يملك القناة والفيديوهات؟', 'أنت. القناة في حسابك ونسلّمك الملفات الجاهزة.'], ['هل يمكنني طلب Shorts أو صور مصغّرة فقط؟', 'نعم. يمكنك طلب جزء واحد أو الإنتاج كاملًا.']],
    },
  },
];

export const APPS = {
  slug: 'apps', img: '/media/s/apps-2560.webp', kind: 'apps', gal: [], prices: [],
  en: {
    title: 'Mobile and web app development for business | VERGHÉTHORN', name: 'Apps',
    desc: 'Mobile and web apps for iPhone, Android and the browser: idea, design, development, launch and support. In English, Arabic and other languages.',
    h1: 'An app people keep on the first screen',
    lead: 'We design and build apps for iPhone, Android and the browser: from a first version that tests the idea to a full product with accounts and payments.',
    facts: [['Works on', 'iPhone, Android, browser'], ['First step', 'a clickable prototype'], ['Languages', 'English, Arabic and others'], ask.en],
    sections: [
      { h: 'What we build', list: ['Ordering, booking and delivery apps', 'Loyalty programmes and client accounts', 'Apps for teams: tasks, warehouse, reports', 'Learning, health and travel apps', 'AI features: chat, search, recommendations'] },
      { h: 'Our own app: Nakhlio', p: ['Nakhlio helps newcomers settle in Medina, Saudi Arabia: housing, transport, services, classifieds, community and prayer times in one app. It works in 11 languages, including right-to-left Arabic, and translates chats between people. The screens above are from the live app: <a href="https://nakhlio.com/" target="_blank" rel="noopener">nakhlio.com</a>.'] },
      { h: 'Start small, then grow', p: ['The first version does one main thing well. You show it to real users, see what they need and pay for the next features when you know they matter.'] },
      { h: 'App or website?', p: ['If people come once, a website is usually enough and costs less. An app makes sense when they return every week, need notifications or work offline. We will tell you honestly which one fits.'] },
    ],
    steps: [['Call', 'Who will use the app, how often and for what.'], ['Prototype', 'You tap through the screens before development starts.'], ['Development in stages', 'You try working versions on your phone as we go.'], ['Launch', 'We prepare and submit the app to the App Store and Google Play.'], ['Support', 'Updates, fixes and new features after launch.']],
    prices: [],
    faq: [['How much does an app cost?', 'It depends on the number of screens and on what happens behind them: accounts, payments, integrations. After a short call we send a fixed quote for each stage.'], ['Do you make both iPhone and Android?', 'Yes. Usually from one shared code base, which costs less than two separate apps.'], ['Who owns the app?', 'You do. The app is published in your developer accounts, and the code is yours.'], ['Is App Store approval guaranteed?', 'No, Apple and Google decide. We follow their rules and fix the comments if the review finds any.']],
  },
  ar: {
    title: 'تطوير تطبيقات الجوال والويب للأعمال | VERGHÉTHORN', name: 'التطبيقات',
    desc: 'تطبيقات جوال وويب لأجهزة iPhone وAndroid والمتصفح: فكرة وتصميم وتطوير وإطلاق ودعم. بالعربية والإنجليزية ولغات أخرى.',
    h1: 'تطبيق يبقيه الناس على الشاشة الأولى',
    lead: 'نصمم ونطوّر تطبيقات لـ iPhone وAndroid والمتصفح: من نسخة أولى تختبر الفكرة إلى منتج كامل بحسابات ومدفوعات.',
    facts: [['يعمل على', 'iPhone وAndroid والمتصفح'], ['الخطوة الأولى', 'نموذج تفاعلي'], ['اللغات', 'العربية والإنجليزية وغيرهما'], ask.ar],
    sections: [
      { h: 'ما الذي نبنيه', list: ['تطبيقات الطلب والحجز والتوصيل', 'برامج الولاء وحسابات العملاء', 'تطبيقات للفرق: المهام والمستودع والتقارير', 'تطبيقات التعليم والصحة والسفر', 'مزايا الذكاء الاصطناعي: دردشة وبحث وتوصيات'] },
      { h: 'تطبيقنا الخاص: Nakhlio', p: ['يساعد Nakhlio القادمين الجدد على الاستقرار في المدينة المنورة: السكن والمواصلات والخدمات والإعلانات والمجتمع ومواقيت الصلاة في تطبيق واحد. يعمل بـ 11 لغة، منها العربية من اليمين إلى اليسار، ويترجم المحادثات بين الناس. الشاشات أعلاه من التطبيق الفعلي: <a href="https://nakhlio.com/" target="_blank" rel="noopener">nakhlio.com</a>.'] },
      { h: 'ابدأ صغيرًا ثم توسّع', p: ['النسخة الأولى تؤدي مهمة رئيسية واحدة بإتقان. تعرضها على مستخدمين حقيقيين وترى ما يحتاجونه، ثم تدفع للمزايا التالية عندما تتأكد من أهميتها.'] },
      { h: 'تطبيق أم موقع؟', p: ['إذا كان الناس يزورونك مرة واحدة، فالموقع يكفي غالبًا وتكلفته أقل. التطبيق مناسب عندما يعودون كل أسبوع أو يحتاجون إلى إشعارات أو العمل دون إنترنت. سنخبرك بصدق أيهما يناسبك.'] },
    ],
    steps: [['مكالمة', 'من سيستخدم التطبيق، وكم مرة، ولماذا.'], ['نموذج تفاعلي', 'تتنقل بين الشاشات قبل بدء التطوير.'], ['تطوير على مراحل', 'تجرّب نسخًا عاملة على هاتفك أثناء العمل.'], ['الإطلاق', 'نجهّز التطبيق ونرسله إلى App Store وGoogle Play.'], ['الدعم', 'تحديثات وإصلاحات ومزايا جديدة بعد الإطلاق.']],
    prices: [],
    faq: [['كم يكلّف التطبيق؟', 'يعتمد ذلك على عدد الشاشات وما يجري خلفها: الحسابات والمدفوعات والتكامل. بعد مكالمة قصيرة نرسل سعرًا ثابتًا لكل مرحلة.'], ['هل تطوّرون لـ iPhone وAndroid معًا؟', 'نعم. غالبًا من قاعدة برمجية واحدة، وهذا أقل تكلفة من تطبيقين منفصلين.'], ['من يملك التطبيق؟', 'أنت. يُنشر التطبيق في حساباتك كمطوّر، والكود ملكك.'], ['هل قبول App Store مضمون؟', 'لا، القرار لـ Apple وGoogle. نلتزم بقواعدهما ونعالج الملاحظات إن وُجدت.']],
  },
};
