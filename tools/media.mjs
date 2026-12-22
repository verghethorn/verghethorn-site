// Creative services: /animation/, /comics/, /youtube/ and app development /apps/. English and Arabic side by side.
// Pictures are the studio's own characters and app concepts; no client names, no invented cases, no prices until agreed.
const ask = { en: ['Price', 'fixed quote after a short brief'], ar: ['السعر', 'عرض سعر ثابت بعد موجز قصير'] };

export const MEDIA = [
  {
    slug: 'animation', img: '/media/s/animation-2560.webp', kind: 'animation',
    gal: [['/media/g/scene.webp', 'A scene from an animated story: two characters in a warm-lit storeroom', 'مشهد من قصة متحركة: شخصيتان في غرفة بإضاءة دافئة'], ['/media/g/character.webp', 'Character sheet: front, side, back and close-up', 'ورقة الشخصية: أمام وجانب وخلف ولقطة قريبة'], ['/media/g/location.webp', 'Location design: a bright college hall', 'تصميم الموقع: قاعة جامعية مضيئة']],
    en: {
      title: 'Cartoon and animated series production | VERGHÉTHORN', name: 'Cartoons & series',
      desc: 'Cartoons, animated series and shorts from idea to finished episode: characters, script, storyboard, animation, voices, music and sound. Worldwide.',
      h1: 'Cartoons that keep viewers waiting for the next episode',
      lead: 'We create characters, build their world and turn it into finished episodes — for a YouTube channel, a brand or your own series.',
      facts: [['Formats', 'series, shorts, music videos, ads'], ['Style', '2D and 3D'], ['Voices', 'any language, or no words at all'], ask.en],
      sections: [
        { h: 'What we make', list: ['Animated series for YouTube, episode by episode', 'Shorts and vertical cartoons for Reels and TikTok', 'Stories for children, with or without words', 'Brand mascots and cartoon ads', 'Trailers, intros and music videos'] },
        { h: 'The same hero in every shot', p: ['Before animation starts, every character gets a sheet: front, side, back, close-up, clothes and colours. Locations get one too. That is why the hero of episode ten looks exactly like the hero of episode one.'] },
      ],
      steps: [['Idea', 'You tell us the story, the audience and where it will be shown.'], ['Characters and world', 'We draw the heroes and locations; you approve them before we go on.'], ['Script and storyboard', 'You see the whole episode as frames before a single one moves.'], ['Animation and sound', 'Movement, voices, music, effects and the final edit.'], ['Delivery', 'Files for every platform: wide, vertical and square.']],
      faq: [['I only have an idea. Is that enough?', 'Yes. We help turn it into characters, a story and a plan for the first episode.'], ['Can you continue my existing series?', 'Yes. Send us your characters and episodes, and we will match the style.'], ['How long can an episode be?', 'From a few seconds for a short to a full episode. Length is the main thing that affects the price and the schedule.'], ['Do you use AI?', 'Yes, together with hand work on the script, frames, editing and sound. It lets a small team make a series that used to need a large one.']],
    },
    ar: {
      title: 'إنتاج الرسوم المتحركة والمسلسلات الكرتونية | VERGHÉTHORN', name: 'رسوم متحركة ومسلسلات',
      desc: 'رسوم متحركة ومسلسلات وفيديوهات قصيرة من الفكرة إلى الحلقة الجاهزة: شخصيات وسيناريو ولوحات قصة وتحريك وأصوات وموسيقى ومؤثرات. حول العالم.',
      h1: 'رسوم متحركة تجعل المشاهد ينتظر الحلقة التالية',
      lead: 'نبتكر الشخصيات ونبني عالمها ونحوّله إلى حلقات جاهزة — لقناة YouTube أو لعلامة تجارية أو لمسلسلك الخاص.',
      facts: [['الأشكال', 'مسلسلات، فيديوهات قصيرة، أغانٍ مصوّرة، إعلانات'], ['الأسلوب', 'ثنائي وثلاثي الأبعاد'], ['الأصوات', 'بأي لغة، أو بلا كلام'], ask.ar],
      sections: [
        { h: 'ماذا نصنع', list: ['مسلسلات متحركة لـ YouTube، حلقة بعد حلقة', 'فيديوهات قصيرة ورسوم عمودية لـ Reels وTikTok', 'قصص للأطفال، بكلام أو بدونه', 'شخصيات للعلامات التجارية وإعلانات كرتونية', 'إعلانات تشويقية ومقدمات وأغانٍ مصوّرة'] },
        { h: 'البطل نفسه في كل لقطة', p: ['قبل بدء التحريك تحصل كل شخصية على ورقة خاصة: من الأمام والجانب والخلف، ولقطة قريبة، والملابس والألوان. وكذلك المواقع. لهذا يبدو بطل الحلقة العاشرة تمامًا كبطل الحلقة الأولى.'] },
      ],
      steps: [['الفكرة', 'تخبرنا بالقصة والجمهور ومكان العرض.'], ['الشخصيات والعالم', 'نرسم الأبطال والمواقع، وتوافق عليها قبل أن نتابع.'], ['السيناريو ولوحات القصة', 'ترى الحلقة كاملة على شكل لقطات قبل تحريك أي منها.'], ['التحريك والصوت', 'الحركة والأصوات والموسيقى والمؤثرات والمونتاج النهائي.'], ['التسليم', 'ملفات لكل منصة: أفقية وعمودية ومربعة.']],
      faq: [['لدي فكرة فقط. هل هذا يكفي؟', 'نعم. نساعدك على تحويلها إلى شخصيات وقصة وخطة للحلقة الأولى.'], ['هل يمكنكم متابعة مسلسلي الحالي؟', 'نعم. أرسل لنا الشخصيات والحلقات وسنلتزم بالأسلوب نفسه.'], ['كم يمكن أن تكون مدة الحلقة؟', 'من بضع ثوانٍ للفيديو القصير إلى حلقة كاملة. المدة هي أكثر ما يؤثر في السعر والجدول.'], ['هل تستخدمون الذكاء الاصطناعي؟', 'نعم، مع عمل يدوي على السيناريو واللقطات والمونتاج والصوت. هذا يتيح لفريق صغير إنتاج مسلسل كان يحتاج إلى فريق كبير.']],
    },
  },
  {
    slug: 'comics', img: '/media/s/comics-2560.webp', kind: 'comics',
    gal: [['/media/g/comic-pages.webp', 'Two comic pages with the studio’s own characters', 'صفحتا كوميكس بشخصيات من ابتكار الاستوديو']],
    en: {
      title: 'Comics, webcomics and character design to order | VERGHÉTHORN', name: 'Comics & characters',
      desc: 'Comics to order: characters, script, pages and lettering for print, webtoons, social media and brands. In English, Arabic and other languages.',
      h1: 'Your story as a comic, page by page',
      lead: 'We invent the characters, write the script and draw the pages — for print, for a phone screen or for your social media.',
      facts: [['Formats', 'print, webtoon, social carousel'], ['Style', 'from children’s books to graphic novels'], ['Languages', 'English, Arabic and others'], ask.en],
      sections: [
        { h: 'What we make', list: ['Comic books and graphic novels', 'Vertical webtoons for phones', 'Short comics and carousels for Instagram', 'Comics that explain a product or a service', 'Personal comics as a gift', 'Characters and mascots with a full sheet of poses and emotions'] },
        { h: 'A comic can become a cartoon', p: ['Characters, locations and storyboards made for a comic are ready for animation. Start with a few pages, see how readers react, then bring the same heroes to YouTube.'] },
      ],
      steps: [['Story', 'We agree on the plot, the mood and the number of pages.'], ['Characters', 'You choose the look of the heroes from sketches.'], ['Page plan', 'Rough panels show how the story reads.'], ['Final pages', 'Drawing, colour, speech bubbles and sound words.'], ['Files', 'Ready for print and for the screen.']],
      faq: [['Can you make a comic in Arabic?', 'Yes. Pages and panels are laid out right to left, not just translated.'], ['Can I be the hero?', 'Yes. Send a few photos and we will draw a character based on you.'], ['Can I print the comic?', 'Yes. We prepare print files at the size your printer asks for.'], ['How many pages should I start with?', 'A few pages are enough to test the style and the story.']],
    },
    ar: {
      title: 'كوميكس وويبتون وتصميم شخصيات حسب الطلب | VERGHÉTHORN', name: 'كوميكس وشخصيات',
      desc: 'كوميكس حسب الطلب: شخصيات وسيناريو وصفحات وكتابة للطباعة والويبتون ووسائل التواصل والعلامات التجارية. بالعربية والإنجليزية ولغات أخرى.',
      h1: 'قصتك على شكل كوميكس، صفحة بعد صفحة',
      lead: 'نبتكر الشخصيات ونكتب السيناريو ونرسم الصفحات — للطباعة أو لشاشة الهاتف أو لحساباتك على وسائل التواصل.',
      facts: [['الأشكال', 'مطبوع، ويبتون، منشورات متتابعة'], ['الأسلوب', 'من كتب الأطفال إلى الروايات المصوّرة'], ['اللغات', 'العربية والإنجليزية وغيرهما'], ask.ar],
      sections: [
        { h: 'ماذا نصنع', list: ['كتب كوميكس وروايات مصوّرة', 'ويبتون عمودي للهواتف', 'كوميكس قصير ومنشورات متتابعة لـ Instagram', 'كوميكس يشرح منتجًا أو خدمة', 'كوميكس شخصي كهدية', 'شخصيات مع ورقة كاملة للوضعيات والمشاعر'] },
        { h: 'الكوميكس يمكن أن يصبح رسومًا متحركة', p: ['الشخصيات والمواقع ولوحات القصة المصممة للكوميكس جاهزة للتحريك. ابدأ ببضع صفحات، وشاهد رد فعل القرّاء، ثم انقل الأبطال أنفسهم إلى YouTube.'] },
      ],
      steps: [['القصة', 'نتفق على الحبكة والأجواء وعدد الصفحات.'], ['الشخصيات', 'تختار شكل الأبطال من الرسوم الأولية.'], ['مخطط الصفحات', 'لوحات أولية توضّح كيف تُقرأ القصة.'], ['الصفحات النهائية', 'الرسم والألوان وفقاعات الحوار وكلمات المؤثرات.'], ['الملفات', 'جاهزة للطباعة وللشاشة.']],
      faq: [['هل تصنعون كوميكس بالعربية؟', 'نعم. نرتّب الصفحات واللوحات من اليمين إلى اليسار، ولا نكتفي بالترجمة.'], ['هل يمكن أن أكون أنا البطل؟', 'نعم. أرسل بعض الصور وسنرسم شخصية مستوحاة منك.'], ['هل يمكنني طباعة الكوميكس؟', 'نعم. نجهّز ملفات الطباعة بالمقاس الذي تطلبه المطبعة.'], ['بكم صفحة أبدأ؟', 'بضع صفحات تكفي لتجربة الأسلوب والقصة.']],
    },
  },
  {
    slug: 'youtube', img: '/media/s/youtube-2560.webp', kind: 'youtube',
    gal: [],
    en: {
      title: 'YouTube content production: videos, Shorts, thumbnails | VERGHÉTHORN', name: 'YouTube content',
      desc: 'Content for YouTube channels: ideas, scripts, animated and live videos, Shorts, thumbnails, voices and channel design. Worldwide.',
      h1: 'Content for your YouTube channel, from idea to upload',
      lead: 'We come up with the format, write scripts, make the videos and Shorts, and design the thumbnails and the channel. You get files ready to publish.',
      facts: [['Formats', 'long videos, Shorts, series'], ['Also', 'thumbnails, titles, channel design'], ['Languages', 'English, Arabic and others'], ask.en],
      sections: [
        { h: 'What we make', list: ['Animated shows and characters for a channel', 'Story videos, explainers and top lists with a voice-over', 'Shorts, Reels and TikTok videos', 'Thumbnails, titles and descriptions', 'Channel design: banner, avatar, intro and end screen', 'Versions of your videos in other languages'] },
        { h: 'One idea, many formats', p: ['A long video gives you Shorts, a comic page and posts. We plan this from the start, so one story works on every platform instead of being made again each time.'] },
        { h: 'What we do not promise', p: ['Nobody can honestly guarantee views. We can give the channel a clear format, a strong first few seconds, good thumbnails and a steady schedule, then improve them using your channel’s statistics.'] },
      ],
      steps: [['Channel and audience', 'What the channel is about, who it is for and who it competes with.'], ['Format and first ideas', 'A repeatable format and a list of episodes.'], ['Pilot', 'One video with a thumbnail, so you can judge the style.'], ['Series', 'Regular videos on an agreed schedule.'], ['Review', 'We look at the numbers and adjust the next videos.']],
      faq: [['Can you start a channel from zero?', 'Yes: the idea, name, design, first videos and a plan for the next ones.'], ['Do I need to be on camera?', 'No. The channel can be animated or use a voice-over.'], ['Who owns the channel and the videos?', 'You do. The channel is in your account, and we hand over the finished files.'], ['Can I order just Shorts or thumbnails?', 'Yes. You can order a single part or the whole production.']],
    },
    ar: {
      title: 'إنتاج محتوى YouTube: فيديوهات وShorts وصور مصغّرة | VERGHÉTHORN', name: 'محتوى YouTube',
      desc: 'محتوى لقنوات YouTube: أفكار وسيناريوهات وفيديوهات متحركة ومصوّرة وShorts وصور مصغّرة وأصوات وتصميم القناة. حول العالم.',
      h1: 'محتوى لقناتك على YouTube، من الفكرة إلى النشر',
      lead: 'نبتكر الفكرة ونكتب السيناريو وننتج الفيديوهات وShorts ونصمم الصور المصغّرة والقناة. تستلم ملفات جاهزة للنشر.',
      facts: [['الأشكال', 'فيديوهات طويلة، Shorts، مسلسلات'], ['أيضًا', 'صور مصغّرة وعناوين وتصميم القناة'], ['اللغات', 'العربية والإنجليزية وغيرهما'], ask.ar],
      sections: [
        { h: 'ماذا نصنع', list: ['برامج متحركة وشخصيات للقناة', 'فيديوهات قصصية وشروحات وقوائم مع تعليق صوتي', 'فيديوهات Shorts وReels وTikTok', 'صور مصغّرة وعناوين وأوصاف', 'تصميم القناة: الغلاف والصورة والمقدمة والخاتمة', 'نسخ من فيديوهاتك بلغات أخرى'] },
        { h: 'فكرة واحدة وأشكال كثيرة', p: ['الفيديو الطويل يمنحك Shorts وصفحة كوميكس ومنشورات. نخطط لذلك من البداية، لتعمل القصة الواحدة على كل منصة بدل إعادة إنتاجها كل مرة.'] },
        { h: 'ما لا نعد به', p: ['لا أحد يستطيع بصدق أن يضمن عدد المشاهدات. ما نقدمه هو فكرة واضحة للقناة وثوانٍ أولى قوية وصور مصغّرة جيدة وجدول منتظم، ثم نحسّنها وفق إحصاءات قناتك.'] },
      ],
      steps: [['القناة والجمهور', 'موضوع القناة ولمن هي ومن ينافسها.'], ['الشكل والأفكار الأولى', 'شكل قابل للتكرار وقائمة حلقات.'], ['الحلقة التجريبية', 'فيديو واحد مع صورة مصغّرة لتحكم على الأسلوب.'], ['السلسلة', 'فيديوهات منتظمة وفق جدول متفق عليه.'], ['المراجعة', 'ننظر إلى الأرقام ونعدّل الفيديوهات التالية.']],
      faq: [['هل يمكنكم بدء قناة من الصفر؟', 'نعم: الفكرة والاسم والتصميم والفيديوهات الأولى وخطة لما بعدها.'], ['هل يجب أن أظهر أمام الكاميرا؟', 'لا. يمكن أن تكون القناة متحركة أو بتعليق صوتي.'], ['من يملك القناة والفيديوهات؟', 'أنت. القناة في حسابك ونسلّمك الملفات الجاهزة.'], ['هل يمكنني طلب Shorts أو صور مصغّرة فقط؟', 'نعم. يمكنك طلب جزء واحد أو الإنتاج كاملًا.']],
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
      { h: 'What we build', list: ['Ordering, booking and delivery apps', 'Loyalty programmes and client accounts', 'Apps for teams: tasks, warehouse, reports', 'Learning, health and travel apps', 'Games and interactive stories with our characters', 'AI features: chat, search, recommendations'] },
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
      { h: 'ما الذي نبنيه', list: ['تطبيقات الطلب والحجز والتوصيل', 'برامج الولاء وحسابات العملاء', 'تطبيقات للفرق: المهام والمستودع والتقارير', 'تطبيقات التعليم والصحة والسفر', 'ألعاب وقصص تفاعلية بشخصياتنا', 'مزايا الذكاء الاصطناعي: دردشة وبحث وتوصيات'] },
      { h: 'ابدأ صغيرًا ثم توسّع', p: ['النسخة الأولى تؤدي مهمة رئيسية واحدة بإتقان. تعرضها على مستخدمين حقيقيين وترى ما يحتاجونه، ثم تدفع للمزايا التالية عندما تتأكد من أهميتها.'] },
      { h: 'تطبيق أم موقع؟', p: ['إذا كان الناس يزورونك مرة واحدة، فالموقع يكفي غالبًا وتكلفته أقل. التطبيق مناسب عندما يعودون كل أسبوع أو يحتاجون إلى إشعارات أو العمل دون إنترنت. سنخبرك بصدق أيهما يناسبك.'] },
    ],
    steps: [['مكالمة', 'من سيستخدم التطبيق، وكم مرة، ولماذا.'], ['نموذج تفاعلي', 'تتنقل بين الشاشات قبل بدء التطوير.'], ['تطوير على مراحل', 'تجرّب نسخًا عاملة على هاتفك أثناء العمل.'], ['الإطلاق', 'نجهّز التطبيق ونرسله إلى App Store وGoogle Play.'], ['الدعم', 'تحديثات وإصلاحات ومزايا جديدة بعد الإطلاق.']],
    prices: [],
    faq: [['كم يكلّف التطبيق؟', 'يعتمد ذلك على عدد الشاشات وما يجري خلفها: الحسابات والمدفوعات والتكامل. بعد مكالمة قصيرة نرسل سعرًا ثابتًا لكل مرحلة.'], ['هل تطوّرون لـ iPhone وAndroid معًا؟', 'نعم. غالبًا من قاعدة برمجية واحدة، وهذا أقل تكلفة من تطبيقين منفصلين.'], ['من يملك التطبيق؟', 'أنت. يُنشر التطبيق في حساباتك كمطوّر، والكود ملكك.'], ['هل قبول App Store مضمون؟', 'لا، القرار لـ Apple وGoogle. نلتزم بقواعدهما ونعالج الملاحظات إن وُجدت.']],
  },
};
