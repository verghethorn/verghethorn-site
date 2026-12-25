// Articles for search engines (EN + RU). Reached only from the small "Articles" link in the footer.
// Each article: slug, date, img (poster from /media/v or a full path), en / ru: { title, desc, body (HTML) }, cta page.

export const ARTICLES_UI = {
  en: { h1: 'Articles', sub: 'Notes on commercials, films and AI production from the VERGHÉTHORN studio.', read: 'Read', min: 'min read', more: 'More articles', src: 'Sources', watch: 'Watch the VERGHÉTHORN video', follow: 'Write to VERGHÉTHORN:', cta: { h: 'Have a project in mind?', p: 'Tell us about it — the director replies personally.', a: 'Start a project', b: 'See the service' }, title: 'Articles — commercials, cinematic advertising and AI video | VERGHÉTHORN', desc: 'Articles about brand commercials, cinematic advertising, product videos, fashion campaigns, hotel videos and AI agents — from the VERGHÉTHORN studio.' },
  ru: { h1: 'Статьи', sub: 'Заметки студии VERGHÉTHORN о рекламе, кино и производстве с AI.', read: 'Читать', min: 'мин чтения', more: 'Другие статьи', src: 'Источники', watch: 'Смотреть видео VERGHÉTHORN', follow: 'Написать VERGHÉTHORN:', cta: { h: 'Есть идея проекта?', p: 'Расскажите о ней — режиссёр ответит лично.', a: 'Начать проект', b: 'Смотреть услугу' }, title: 'Статьи — реклама для брендов, кинематографичная реклама и AI-видео | VERGHÉTHORN', desc: 'Статьи о рекламе для брендов, кинематографичной рекламе, видео о продукте, fashion-кампаниях, видео для отелей и AI-агентах — от студии VERGHÉTHORN.' },
};

export const ARTICLES = [
{
  slug: 'real-estate-video-marketing', date: '2026-12-25', img: '/media/a/real-estate-video.webp', page: 'commercials',
  sources: [
    ['Rightmove — House Price Index (14 Dec 2026)', 'https://www.rightmove.co.uk/news/house-price-index/'],
    ['StagedReel — How to add a video to your Zillow listing (updated 14 Dec 2026)', 'https://stagedreel.com/zillow-listing-video'],
    ['Elite Agent — Property walkthrough reels on the realestate.com.au app home screen (2026)', 'https://eliteagent.com/agents-to-get-prime-video-real-estate-on-realestate-com-aus-app-home-screen/'],
    ['Arch2Video — Real estate video statistics, every number sourced (Nov 2026)', 'https://arch2video.com/blog/real-estate-video-statistics'],
    ['Donarus — AI listing video rules 2026 (checked 3 Oct 2026)', 'https://donarus.com/guides/ai-listing-video-rules/'],
    ['PropertyVideos.ai — Landscape or portrait: where your listing video gets watched in 2026', 'https://propertyvideos.ai/blogs/landscape-or-portrait-listing-video-2026'],
    ['Beeps Digital — Dubai property advertising permits: Trakheesi and Madmoun (2026)', 'https://beepsdigital.com/blog/dubai-property-advertising-permit-trakheesi/'],
  ],
  en: { title: 'Real estate video: how to sell property with video', desc: 'Real estate video in plain words: what to film in a home, how long it should be, wide or vertical, what the numbers really show and when AI must be disclosed.',
    body: `<p>Buyers have plenty to choose from, and most of them meet a home on a screen first. In Britain, Rightmove reported on 14 December that new asking prices fell 2.9% in a month, the largest monthly drop since 2012, with a high number of homes on the market. When there is that much choice, a listing has to explain itself quickly. <b>Real estate video</b> does this well if it shows the home honestly and in the right order. Here is what to film, where to publish it and which promises to ignore.</p>
<h2>Does real estate video really sell property?</h2>
<p>It helps, but be careful with the numbers. You have probably seen the claim that listings with video get 403% more enquiries. Two recent reviews of the statistics looked for the original study and could not find one.</p>
<p>These figures have a clearer origin:</p>
<ul>
<li>On realestate.com.au, listings with a video received on average <b>43% more inspection requests</b> than those without. This is the portal’s own data for July to December 2025. It shows a link, not proof: better homes and better agents may also use video more often.</li>
<li>In a 2024 survey of American buyers by the National Association of Realtors, <b>37%</b> used an online video site in their search.</li>
<li>In the association’s 2025 report, <b>83%</b> of buyers called photos very useful, 41% said so about virtual tours and 29% about videos.</li>
</ul>
<p>So video does not replace good photographs. Photos win the click. Video explains what photos cannot: how the rooms connect, how the light moves and what it feels like to arrive.</p>
<h2>What to film: a simple plan for 60 seconds</h2>
<figure><img src="/media/a/real-estate-video-en.svg" width="1200" height="460" alt="Plan of a 60-second property video: best feature, arrival, route through the rooms, life around the home, facts and contact" loading="lazy" decoding="async"><figcaption>Our suggested order. The best feature comes first, not last.</figcaption></figure>
<ol>
<li><b>Open with the reason to stay.</b> The view, the terrace, the high ceiling. Do not open with a logo.</li>
<li><b>Show the arrival.</b> The street, the entrance, the door. People want to know where they are.</li>
<li><b>Walk the real route.</b> Hall, living room, kitchen, bedrooms. If you jump around, nobody understands the plan.</li>
<li><b>Show life nearby.</b> A park, a school, a metro station, a quiet courtyard.</li>
<li><b>End with facts.</b> Size, price if it is public, and one way to get in touch.</li>
</ol>
<p>Prepare the home as carefully as for photos. Clear the surfaces, switch on the lamps, open the curtains and film when the main room gets its best light. Move slowly. Most amateur tours fail because the camera turns too fast. Before you film, take away family photos, documents and anything that shows who lives there.</p>
<h2>Wide or vertical?</h2>
<p>You need both, because people watch in different places. A listing page, a website and YouTube are built for a wide picture. Reels, TikTok and Stories are vertical. Portals are changing too: since July 2026, realestate.com.au has been bringing vertical walkthroughs to the home screen of its app.</p>
<p>Plan both versions before the shoot, not in the edit. A wide living room cropped to a narrow strip often loses the very thing you wanted to show. Our guide to <a href="/articles/vertical-video-for-business/">vertical video for business</a> covers framing and captions.</p>
<p>Check the portal’s rules as well. Zillow’s built-in player, for example, belongs to its Showcase listings. The clip can last up to 120 seconds, has to come through the listing’s photographer and may not carry a permanent agency logo. It also starts without sound, so key facts should appear as text.</p>
<h2>Drone, walkthrough or film: which one do you need?</h2>
<ul>
<li><b>Phone walkthrough.</b> Enough for an ordinary flat or a rental that has to go live tomorrow.</li>
<li><b>Professional listing video.</b> Right for family homes, new developments and any property where light and space are the main argument.</li>
<li><b>Drone shots.</b> Useful when land, sea, a view or the distance to something matters. For a flat on the third floor they add little. Permission to fly depends on the country and the district.</li>
<li><b>A short film.</b> For a villa, a hotel residence or a whole project, where you sell a way of life and the buyer may be in another country.</li>
</ul>
<h2>AI in property video: what you must disclose</h2>
<p>AI can now turn a set of photos into a moving tour. That is fine while the picture stays true. It becomes a problem when the software adds a window, hides a power line or replaces a grey sky with a sunset.</p>
<p>The rules are getting stricter. Since January 2026, California has required a clear notice and access to the original pictures when listing images are digitally altered. The Arizona listing service ARMLS applies its “Digitally Altered” mark to changed stills inside videos too, with fines from December 2026. In Dubai, a property advertisement needs a Trakheesi permit number, including on social media, and print and audiovisual ads carry a verification QR code.</p>
<p>Other markets have their own laws, so ask your agent or lawyer before you publish. One habit is safe everywhere: never change what a buyer will find at the viewing, and say so when furniture or movement was created by a computer.</p>
<h2>Before you order a video</h2>
<ol>
<li>Write one sentence: who will buy this home, and why.</li>
<li>List three things that photos do not show.</li>
<li>Decide where the video will live: portal, website, Instagram or a message to buyers abroad.</li>
<li>Ask for wide and vertical versions, and one version without a logo.</li>
<li>Count viewing requests before and after, not only views.</li>
</ol>
<p>If you have never written a task for a studio, use our <a href="/articles/video-production-brief/">video brief guide</a>.</p>
<h2>The short answer</h2>
<p>Good photos first, then a calm, honest video of about a minute, in two formats. For a special property, make a film that sells the place and not only the square metres.</p>
<p>VERGHÉTHORN makes <a href="/commercials/">commercials and films</a> for companies and brands, and a home or a new development can be the hero of one. Send a few photos and a short description through the <a href="/start/">project page</a>, and we will tell you which format makes sense.</p>
<p><small>Photo: VonPhotography, cropped, <a href="https://commons.wikimedia.org/wiki/File:Professional_Wellington_property_photography.jpg" rel="nofollow noopener" target="_blank">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="nofollow noopener" target="_blank">CC BY-SA 4.0</a></small></p>` },
},
{
  slug: 'ai-avatar-video-for-business', date: '2026-12-24', img: '/media/a/ai-avatar-video-business.webp', page: 'films',
  sources: [
    ['TechSmith — Do AI voices and avatars improve learning? (28 Oct 2026, updated 16 Dec 2026)', 'https://www.techsmith.com/blog/ai-voices-avatars-in-training-videos/'],
    ['Zenodo — Human and AI avatar presenters in product videos, 630 consumers in five European countries: replication package (21 Dec 2026)', 'https://zenodo.org/records/25497203'],
    ['Frontiers in Psychology — Human and AI anchors in live-streaming commerce (4 May 2026)', 'https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1797803/pdf'],
    ['Net Influencer — HeyGen adds likeness protection to AI avatars (18 Dec 2026)', 'https://netinfluencer.com/heygen-adds-likeness-protection-to-ai-avatars-after-ceo-was-targeted-by-deepfake-scam'],
    ['HeyGen — Introducing Avatar V (updated 4 Dec 2026)', 'https://www.heygen.com/blog/announcing-avatar-v'],
    ['Usercentrics — EU AI Act: Digital Omnibus and Article 50 transparency (updated 23 Nov 2026)', 'https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/'],
    ['ActuIA — AI Act obligations in force and delays (6 Oct 2026)', 'https://www.actuia.com/en/news/ai-act-obligations-in-force-and-delays-under-omnibus-2026-1744/'],
    ['YouTube Help — Disclosing use of GenAI content', 'https://support.google.com/youtube/answer/14328491?hl=en'],
    ['TikTok Support — About AI-generated content', 'https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content'],
  ],
  en: { title: 'AI avatar video for business: when it works and when it fails', desc: 'AI avatar video for business in plain words: where a digital presenter saves time, where people want a real face, and how to label AI video on each platform.',
    body: `<p>Type a script, choose a face, and a few minutes later a presenter is reading it in ten languages. <b>AI avatar video for business</b> is now that simple to make, which is why so many companies make it for the wrong job. An avatar can explain a process very well. It can also make a welcome message from the director feel cold. Here is what recent research shows, which tasks suit a digital presenter, and what you have to disclose.</p>
<h2>What is an AI avatar video?</h2>
<p>It is a video in which a computer-generated person speaks your text. There are two kinds. A <b>stock avatar</b> is a ready-made presenter that other companies can use too. A <b>personal avatar</b> is a digital copy of a real person, such as the founder or a trainer. HeyGen, one of the large platforms, says its current model needs a 15-second phone clip to build one.</p>
<p>The quality of the face is no longer the main question. The main question is whether your viewer needs information or needs a person.</p>
<h2>When AI avatar video for business works</h2>
<figure><img src="/media/a/ai-avatar-video-business-en.svg" width="1200" height="460" alt="Two columns. An AI avatar fits step-by-step guides, staff training, multilingual messages and common questions. A real person fits a founder speaking, client stories, sensitive topics, and food, places and products" loading="lazy" decoding="async"><figcaption>Decide by the message, not by the tool.</figcaption></figure>
<p>In a study published in October 2026, TechSmith compared several ways of presenting the same short instruction. Viewers who saw an AI avatar in a small window beside the screen answered 76% of quiz questions correctly. With a human in the same small window it was 63%, and with a full-screen avatar 67%. TechSmith sells avatar tools and does not state the sample size, so treat this as a hint, not proof. The practical lesson is still useful: keep the avatar small and let the screen do the teaching.</p>
<p>Good jobs for an avatar:</p>
<ul>
<li><b>Tutorials and onboarding.</b> How to use the app, fill in the form, place an order.</li>
<li><b>Training that changes often.</b> You edit a sentence and render again instead of booking a new shoot.</li>
<li><b>Several languages.</b> One script, one presenter, versions for each market. Have a native speaker check every one.</li>
<li><b>Frequent questions.</b> Delivery, returns, documents, opening hours.</li>
</ul>
<h2>When you need a real person</h2>
<p>The same study found that viewers were least comfortable with avatars where they expected someone in person, such as a CEO welcome or a team update. An experiment with 439 viewers of live shopping in China, published in May 2026, found that human hosts produced higher trust and purchase intention overall. AI hosts had an advantage in one respect only: they seemed more responsive to people who came with a purely practical goal.</p>
<p>The question is not closed. A European project had 630 consumers in five countries rate a human and an avatar reading the same product script. The data was updated this week, and the authors themselves note that the two presenters were different people, so even careful tests have limits.</p>
<p>So film a human being for the founder’s story, client testimonials, apologies and anything sensitive. Do the same for food, interiors and products that people want to see handled. Our guide to <a href="/articles/brand-film-about-company/">brand films</a> covers that kind of video.</p>
<h2>Do you have to say it is AI?</h2>
<p>In most cases, yes, and it is wise even where nobody asks.</p>
<ul>
<li><b>YouTube</b> requires disclosure for realistic content made or meaningfully altered with AI, for example a real person appearing to say something they didn’t.</li>
<li><b>TikTok</b> requires a label on AI-generated content with realistic images, audio or video.</li>
<li><b>European Union.</b> Transparency rules in Article 50 of the AI Act have applied since 2 August 2026. A company that publishes a deepfake, including a digital copy of its own director, must disclose it clearly. Whether a fully invented face counts is less obvious, so labelling is the safe choice. The rules can also reach companies outside the EU if the video is used there.</li>
</ul>
<p>This is a summary, not legal advice. A short line on screen, such as “Presenter created with AI”, costs you nothing and removes the feeling of being tricked.</p>
<h2>Whose face is it?</h2>
<p>If the avatar copies an employee, get written consent that says where the video may appear, for how long, and what happens when the person leaves. Never build an avatar from someone’s photos without permission.</p>
<p>Fraud is the other side. On 18 December 2026 HeyGen announced Identity Vault, which checks uploaded faces against protected people and blocks copies made without consent. The company’s CEO said a fake video of him promoting a crypto scam had been seen by more than 200,000 people. The tool covers only that platform and does not protect the voice. If your director’s face is known, tell clients which channels are really yours.</p>
<h2>How to test an avatar without wasting money</h2>
<ol>
<li><b>Pick one dull, useful video.</b> A question your team answers every day is ideal.</li>
<li><b>Write for the ear.</b> Short sentences, one idea each, 45 to 60 seconds in total.</li>
<li><b>Show things.</b> Screens, hands, product shots. The avatar only links them.</li>
<li><b>Check names, numbers and stress.</b> Avatars mispronounce brands and places with great confidence.</li>
<li><b>Label it and compare.</b> Watch how far people get, and whether the question stops coming to your inbox.</li>
</ol>
<p>If it works, make ten more. If people drop out in the first seconds, the problem is usually the script, not the face.</p>
<h2>The short answer</h2>
<p>Use an avatar as a patient instructor, not as the face of the company. Many businesses need both: a real film that earns trust and a set of quick avatar videos that explain the details.</p>
<p>VERGHÉTHORN makes <a href="/films/">films with real people</a> and AI-assisted video, and will tell you honestly which one your task needs. If the job is a product or an app, see also <a href="/articles/explainer-video-product-app/">how an explainer video works</a>. Then describe your idea on the <a href="/start/">project page</a> in a few lines.</p>
<p><small>Photo: Enchantmentvideo, cropped, <a href="https://commons.wikimedia.org/wiki/File:Studio_Teleprompter.jpg" rel="nofollow noopener" target="_blank">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="nofollow noopener" target="_blank">CC BY-SA 4.0</a></small></p>` },
},
{
  slug: 'seo-for-new-business-website', date: '2026-12-23', img: '/media/a/seo-new-business-website.webp', page: 'websites',
  sources: [
    ['Google Search Central — SEO Starter Guide', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
    ['Google Search Central — Guide to optimizing for generative AI features on Google Search', 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide'],
    ['Google Search Status Dashboard — December 2026 core update (completed 18 Dec 2026)', 'https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X'],
    ['Google Search Status Dashboard — January 2027 core update preannounced (16 Dec 2026)', 'https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp'],
    ['Search Engine Journal — How long crawling, indexing and recovery can take (4 Oct 2026)', 'https://www.searchenginejournal.com/google-crawling-indexing-recovery-timing-ranges/591829/'],
    ['Search Engine Journal — December 2026 core update finishes rolling out (18 Dec 2026)', 'https://searchenginejournal.com/google-december-2026-core-update-complete/602140'],
    ['Galeria Stron — Website SEO in December 2026: AI clicks in Search Console', 'https://www.galeriastron.com/en/blog/website-seo-december-2026-ai-clicks-search-console-core-update/'],
    ['Google Business Profile Help — Tips to improve your local ranking', 'https://support.google.com/business/answer/7091'],
  ],
  en: { title: 'SEO for a new business website: what to do first in 2027', desc: 'SEO for a new business website in plain words: what to set up on launch day, which pages to write, how long Google takes, and what you can safely ignore.',
    body: `<p>The site is live, you type your service into Google, and it is nowhere to be found. That is normal for the first weeks. <b>SEO for a new business website</b> is mostly a short list of unglamorous jobs done in the right order: let Google in, answer what customers ask, and give people a reason to mention you. Here is that list, checked against Google’s own documentation and this month’s news.</p>
<h2>How long does SEO take for a new website?</h2>
<p>Google’s starter guide says some changes take effect in hours and others in several months, and suggests waiting a few weeks before judging your work. In October 2026 Google’s Gary Illyes showed more detailed ranges at an event in Barcelona. According to an attendee’s recap, a new URL is typically discovered in about 20 hours and a sitemap processed in about 24. The slowest cases run to weeks, months or never, sometimes because of quality.</p>
<figure><img src="/media/a/seo-new-business-website-en.svg" width="1200" height="460" alt="Timeline of SEO for a new website: launch day for Search Console, sitemap and titles; first days when Google finds pages; first weeks with impressions; months two to six for improving pages, reviews and links" loading="lazy" decoding="async"><figcaption>Being found is quick. Being chosen takes longer.</figcaption></figure>
<p>So expect your company name to appear first, then narrow questions about your services, and broad phrases last. Anyone who promises first place by a certain date is guessing.</p>
<h2>Launch day: let Google see the site</h2>
<ol>
<li><b>Remove the “do not index” setting.</b> Developers often hide a site while building it and forget to open it. Ask about it directly.</li>
<li><b>Verify the site in Google Search Console.</b> It is free and shows what Google has indexed, which queries bring people and what is broken. Do the same in Bing Webmaster Tools, and in Yandex Webmaster if you have Russian-speaking clients.</li>
<li><b>Submit a sitemap.</b> Google says it isn’t required, but for a young site with few links it is an easy way to list your pages.</li>
<li><b>Open every page on a phone.</b> Text readable, buttons easy to tap, form sends, nothing covers the content.</li>
<li><b>Search for <i>site:yourdomain.com</i>.</b> If your pages appear, you are in the index.</li>
</ol>
<h2>One customer question, one page</h2>
<p>A single “Services” page with ten bullet points rarely answers anything well. Give each main service its own page: what it is, who it is for, how it works, what affects the price, how long it takes, real examples and a way to contact you. Not sure how many pages you need? Compare <a href="/articles/landing-page-vs-website/">a landing page and a company website</a> first.</p>
<p>Write the title as a person would say it: service, place if it matters, company name. Google recommends titles that are unique, clear and accurate, and a short description that is different for every page. Add your own photos with a plain description in the alt text.</p>
<p>For topics, open your chat history instead of a keyword tool. The questions clients send you every week are your best headlines.</p>
<h2>What changed in Google this December</h2>
<ul>
<li><b>Core update.</b> The December 2026 update ran from 2 to 18 December. Google said it improves how its systems understand content, including for longer and more complex questions. Another one is already announced for January 2027, with freshness among its themes.</li>
<li><b>AI answers are now measurable.</b> Since 1 December, Search Console shows clicks from AI features in Search, not only impressions.</li>
<li><b>No separate trick for AI.</b> Google’s guide says optimizing for AI answers is still SEO. It asks for first-hand knowledge rather than a summary of what others wrote, and warns against making a page for every possible wording of a query.</li>
</ul>
<p>If your numbers jump during an update, don’t rewrite the site in a panic. Google advises waiting at least a full week after an update ends before comparing.</p>
<h2>Local business? Do this in the first week</h2>
<p>If clients visit you or you travel to them, create a Google Business Profile and verify it. Fill in the category, hours, address or service area, and photos, then ask real clients for reviews and reply to them. Google says local results depend mainly on relevance, distance and popularity, and that nobody can pay for a better local ranking.</p>
<h2>What you can safely ignore</h2>
<ul>
<li><b>The keywords meta tag.</b> Google Search doesn’t use it.</li>
<li><b>A magic word count.</b> There is no minimum or maximum length.</li>
<li><b>Keywords in the domain.</b> They have hardly any effect on ranking. Choose a name people remember.</li>
<li><b>Repeating a phrase again and again.</b> It tires readers and breaks Google’s spam policies.</li>
<li><b>Packages of hundreds of links.</b> Better: partners, suppliers, local directories and your own social profiles, where real people click.</li>
</ul>
<h2>A simple plan for the first three months</h2>
<ul>
<li><b>Month 1:</b> launch checks, Search Console, one page per main service, business profile.</li>
<li><b>Month 2:</b> four to six articles that answer real client questions, each linking to the matching service.</li>
<li><b>Month 3:</b> open the queries report, find pages that are shown but not clicked, and improve their titles and first paragraphs. Update facts that have aged.</li>
</ul>
<p>Count requests, not positions. Ten visitors who need your service are worth more than a thousand who don’t.</p>
<p>VERGHÉTHORN builds <a href="/websites/">websites for businesses</a> with this groundwork included: clear structure, fast pages, titles, sitemap and a request form. If you are only planning a site, read <a href="/articles/order-business-website/">how to order a business website</a>, then tell us about your business on the <a href="/start/">project page</a>. Three lines are enough to begin.</p>
<p><small>Photo: Lauren Mancke, <a href="https://unsplash.com/photos/aOC7TSLb1o8" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
},
{
  slug: 'brand-film-about-company', date: '2026-12-22', img: '/media/a/brand-film-about-company.webp', page: 'films',
  sources: [
    ['Wyzowl — Video Marketing Statistics 2027 (survey of 233 marketers and consumers, late 2026)', 'https://wyzowl.com/video-marketing-statistics/'],
    ['Netlight — Netlight launches its first brand film after 27 years (4 Nov 2026)', 'https://www.netlight.com/newsroom/netlight-launches-first-brand-film'],
    ['Godrej Industries Group — brand film "At Godrej Industries, We Craft" (PR Newswire via Yahoo Finance, Aug 2026)', 'https://finance.yahoo.com/media-advertising/articles/godrej-industries-group-unveils-brand-054700785.html'],
    ['Digital Information World — PhotoShelter research on AI video and brand trust (24 Nov 2026)', 'https://digitalinformationworld.com/2026/11/ai-generated-brand-videos-consumer-trust.html'],
    ['AdIndex — Rambler&Co presents its first AI-made corporate image video (25 Nov 2026, in Russian)', 'https://adindex.ru/news/releases/2026/11/25/351551.phtml'],
  ],
  en: { title: 'Brand film or "about us" video: what your company needs in 2026', desc: 'What a brand film is, how it differs from an "about us" video and a commercial, how long it should be, how to plan one and which mistakes cost trust in 2026.',
    body: `<p>People check a company before they write to it. They open the site, look for a face, a place, some proof that there is someone real behind the logo. A <b>brand film</b> answers that in a couple of minutes better than a page of text. But many companies order "a video about us" without deciding what it is for, and get a slow tour of the office with a drone shot at the end. Here is how to choose the right format, what recent brand films show, and how to plan yours.</p>
<h2>What is a brand film, and how is it different from an "about us" video?</h2>
<p>A brand film tells why a company exists and what it believes in. It sells a feeling and an idea, not a product. An "about us" video is more practical: who you are, what you do, how you work. A commercial has one offer and asks for one action.</p>
<figure><img src="/media/a/brand-film-about-company-en.svg" width="1200" height="460" alt="Comparison of three formats: a brand film explains why the company exists in 1 to 3 minutes, an about us video explains who you are in 60 to 90 seconds, a commercial makes one offer in 6 to 30 seconds" loading="lazy" decoding="async"><figcaption>Three formats, three jobs. Mixing them in one video usually weakens all three.</figcaption></figure>
<p>A simple test: if a new client must understand your service, start with the "about us" video. If people already understand what you do but see no difference between you and competitors, you need a brand film. If you need sales this month, order a <a href="/commercials/">commercial</a> first.</p>
<h2>What companies released in 2026</h2>
<ul>
<li><b>Netlight</b>, a consultancy, published its first brand film in November 2026, after 27 years in business. There is no office tour in it: a white horse and a futuristic rider cross natural landscapes. The company says the idea is co-creation, with human connection ahead of technology.</li>
<li><b>Godrej Industries Group</b> in India went the opposite way in August 2026. Its film "We Craft" was shot across its real offices, farms, factories and construction sites and builds everything on one verb.</li>
<li><b>Rambler&amp;Co</b>, a Russian media holding, showed its first corporate image video made with AI in November 2026. The visuals were generated, but the script, direction and art direction were done by people.</li>
</ul>
<p>Metaphor, documentary, AI: three different routes. What they share is one idea that fits in a sentence. That is the part to copy, not the horse.</p>
<h2>What viewers expect: quality and honesty</h2>
<p>In Wyzowl's latest survey, carried out in late 2026 among 233 marketers and consumers, 91% of businesses said they use video in marketing, and 94% of consumers said the quality of a video affects how much they trust the brand behind it. The sample is small, but the direction is clear: a careless video about your company is worse than none.</p>
<p>AI needs the same care. Research by PhotoShelter, a software vendor that surveyed 500 US marketers and 500 consumers, found that 56% of consumers would trust a brand less if they knew AI was used in its video. At the same time, 84% said they trust brands more when they see customers, employees or community. So AI is useful for scenes you cannot film: history, a future product, a metaphor. Your people, your workshop and your clients should be real. Never generate "employees" who don't exist.</p>
<h2>How long should a company video be?</h2>
<p>There is no single right number. In the same Wyzowl survey, 40% said 30–60 second videos work best, down from 51% a year earlier, while the share choosing 2–3 minutes grew from 5% to 15%. In practice we suggest one main film of 60 seconds to 2 minutes for the site and meetings, plus short cuts of 15–30 seconds for social media. PhotoShelter's data says more than half of viewers decide within five seconds, so begin with your strongest image, not with an animated logo.</p>
<h2>How to plan a brand film: six steps</h2>
<ol>
<li><b>One sentence.</b> Finish the phrase: "After this film, people should think that we…" If you need the word "and", cut it.</li>
<li><b>One viewer.</b> A client, a partner, an investor or a future employee. A film for everybody moves nobody.</li>
<li><b>Proof.</b> List what can be shown: a process, hands at work, a place, a client's result. Everything that cannot be shown stays in the text on the site.</li>
<li><b>Hero.</b> The founder, a craftsman, a client or a metaphor. If the founder is stiff on camera, record an interview and use the voice over images.</li>
<li><b>Script and storyboard.</b> Approve them before the shoot; changes on paper cost almost nothing. Our <a href="/articles/video-production-brief/">one-page video brief</a> will help.</li>
<li><b>Versions.</b> Decide in advance: horizontal for the site, vertical for social media, subtitles, languages. Shooting for both formats is far cheaper than shooting twice.</li>
</ol>
<h2>Mistakes that make a company video forgettable</h2>
<ul>
<li>Words that fit any company: "a dynamic team", "individual approach", "quality and reliability".</li>
<li>A list of every service, award and branch instead of one story.</li>
<li>Stock clips of strangers shaking hands.</li>
<li>Details that age fast: staff numbers, "new" products, dates in the voice-over.</li>
<li>No plan for where the film will live. Put it at the top of the About page, in proposals, at the start of meetings and on your channel.</li>
</ul>
<p>VERGHÉTHORN makes <a href="/films/">brand films and company videos</a>: from the idea and script to the shoot, AI scenes where they are honest, sound and versions for every screen. You can see how we work on <a href="https://www.youtube.com/@verghethorn">YouTube</a>. Tell us about your company on the <a href="/start/">project page</a>, even in three lines: we will suggest the format that fits the job.</p>
<p><small>Photo: Brands&amp;People, <a href="https://unsplash.com/photos/br2HgQuvq6I" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
  ru: { title: 'Имиджевый ролик о компании: зачем нужен и как сделать в 2026 году', desc: 'Имиджевый ролик о компании: чем отличается от рекламы и видео «о нас», какой длины делать, примеры 2026 года, план из шести шагов и частые ошибки.',
    body: `<p>Прежде чем написать в компанию, люди её проверяют: открывают сайт, ищут лица, место, хоть какое-то подтверждение, что за логотипом есть живые люди. <b>Имиджевый ролик о компании</b> отвечает на это за пару минут лучше, чем страница текста. Но часто заказывают просто «видео про нас» — и получают прогулку по офису с дроном в финале. Разбираем, какой формат нужен именно вам, что показывают свежие примеры и как спланировать съёмку.</p>
<h2>Чем имиджевый ролик отличается от видео «о компании» и рекламы</h2>
<p>Имиджевый ролик рассказывает, зачем компания существует и во что верит. Он продаёт не товар, а впечатление и идею. Видео «о компании» практичнее: кто вы, что делаете, как работаете. У рекламного ролика одно предложение и один призыв к действию.</p>
<figure><img src="/media/a/brand-film-about-company-ru.svg" width="1200" height="460" alt="Сравнение трёх форматов: имиджевый ролик на 1–3 минуты объясняет, зачем существует компания, видео о компании на 60–90 секунд рассказывает, кто вы, рекламный ролик на 6–30 секунд делает одно предложение" loading="lazy" decoding="async"><figcaption>Три формата — три задачи. Если смешать их в одном видео, слабеют все три.</figcaption></figure>
<p>Простая проверка. Клиенты не понимают, чем вы занимаетесь? Начните с видео «о компании». Понимают, но не видят разницы между вами и конкурентами? Нужен имиджевый ролик. Продажи нужны уже в этом месяце? Сначала закажите <a href="/commercials/">рекламный ролик</a>.</p>
<h2>Примеры имиджевых роликов 2026 года</h2>
<ul>
<li><b>Rambler&amp;Co</b> в ноябре 2026 года показал свой первый корпоративный имиджевый ролик, созданный с помощью ИИ. Главная мысль — медиа как ежедневный спутник человека. Картинку сделали нейросети, но сценарий, режиссура и арт-дирекшн остались за людьми.</li>
<li><b>Netlight</b>, консалтинговая компания, выпустила первый бренд-фильм в ноябре 2026 года, спустя 27 лет работы. Офиса в нём нет: белая лошадь и всадник из будущего едут через природные пейзажи. Идея — совместное создание, где связь между людьми важнее технологий.</li>
<li><b>Godrej Industries Group</b> из Индии в августе 2026 года пошла обратным путём: фильм сняли в настоящих офисах, на фермах, заводах и стройках и построили вокруг одного слова — «создаём».</li>
</ul>
<p>Метафора, документальность, ИИ — три разных пути. Общее у них одно: идея помещается в одно предложение. Это и стоит перенять, а не лошадь.</p>
<h2>Чего ждёт зритель: качество и честность</h2>
<p>В свежем опросе Wyzowl (конец 2026 года, 233 маркетолога и потребителя) 91% компаний сказали, что используют видео в маркетинге, а 94% потребителей — что качество ролика влияет на доверие к бренду. Выборка небольшая, но вывод понятный: небрежное видео о компании хуже, чем никакого.</p>
<p>С ИИ та же история. По исследованию PhotoShelter (это разработчик софта, опрошены 500 маркетологов из США и 500 потребителей), 56% людей меньше доверяли бы бренду, узнав, что видео сделано с ИИ. Зато 84% больше доверяют компаниям, которые показывают клиентов, сотрудников и своё сообщество. Поэтому ИИ хорош для того, что нельзя снять: прошлое, будущий продукт, метафора. А люди, цех и клиенты должны быть настоящими. Генерировать несуществующих «сотрудников» нельзя.</p>
<h2>Какой длины делать ролик о компании</h2>
<p>Единого правильного числа нет. В том же опросе Wyzowl 40% назвали лучшей длиной 30–60 секунд (год назад — 51%), а доля тех, кто выбрал 2–3 минуты, выросла с 5% до 15%. На практике советуем один основной фильм от минуты до двух для сайта и встреч и короткие версии по 15–30 секунд для соцсетей. По данным PhotoShelter, больше половины зрителей решают, смотреть ли дальше, за первые пять секунд. Начинайте с самого сильного кадра, а не с заставки с логотипом.</p>
<h2>Как сделать имиджевый ролик: шесть шагов</h2>
<ol>
<li><b>Одна фраза.</b> Продолжите: «После ролика люди должны подумать, что мы…» Если понадобилось слово «и», сокращайте.</li>
<li><b>Один зритель.</b> Клиент, партнёр, инвестор или будущий сотрудник. Фильм для всех не трогает никого.</li>
<li><b>Доказательства.</b> Выпишите, что можно показать: процесс, руки за работой, место, результат клиента. Что показать нельзя — оставьте в тексте на сайте.</li>
<li><b>Герой.</b> Основатель, мастер, клиент или метафора. Если основатель зажимается в кадре, запишите интервью и положите голос на картинку.</li>
<li><b>Сценарий и раскадровка.</b> Утвердите их до съёмки: правки на бумаге почти ничего не стоят. Поможет наш <a href="/articles/video-production-brief/">бриф на одну страницу</a>.</li>
<li><b>Версии.</b> Решите заранее: горизонтальная для сайта, вертикальная для соцсетей, субтитры, языки. Снять сразу под оба формата намного дешевле, чем снимать дважды.</li>
</ol>
<h2>Ошибки, из-за которых ролик не запоминают</h2>
<ul>
<li>Слова, которые подходят любой фирме: «динамичная команда», «индивидуальный подход», «качество и надёжность».</li>
<li>Перечень всех услуг, наград и филиалов вместо одной истории.</li>
<li>Стоковые кадры, где незнакомцы жмут руки.</li>
<li>Детали, которые быстро устаревают: число сотрудников, «новинки», даты в дикторском тексте.</li>
<li>Нет плана, где ролик будет жить. Поставьте его вверху страницы «О компании», в коммерческие предложения, в начало встреч и на свой канал.</li>
</ul>
<p>VERGHÉTHORN делает <a href="/films/">имиджевые фильмы и ролики о компаниях</a>: от идеи и сценария до съёмки, честных ИИ-сцен, звука и версий для каждого экрана. Как мы работаем, видно на <a href="https://www.youtube.com/@verghethorn">YouTube</a>. Расскажите о компании на <a href="/start/">странице проекта</a>, хотя бы в трёх строках, и мы предложим подходящий формат.</p>
<p><small>Фото: Brands&amp;People, <a href="https://unsplash.com/photos/br2HgQuvq6I" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
},
{
  slug: 'telegram-bot-for-business', date: '2026-12-21', img: '/media/a/telegram-bot-for-business.webp', page: 'chatbots',
  sources: [
    ['Telegram — Bot API changelog: Bot API 10.5 (22 Nov 2026) and 10.4 (9 Nov 2026)', 'https://core.telegram.org/bots/api-changelog'],
    ['Telegram Blog — Guest AI Bots, Bot-to-Bot Chats, Chat Automation and more (7 May 2026)', 'https://telegram.org/blog/ai-bot-revolution-11-new-features'],
    ['Telegram — Bot Payments API for physical goods and services', 'https://core.telegram.org/bots/payments'],
    ['Telegram — Bot Payments API for digital goods and services (Telegram Stars)', 'https://core.telegram.org/bots/payments-stars'],
    ['TechCrunch — Telegram founder Pavel Durov says app now has 1B users (19 Mar 2025)', 'https://techcrunch.com/2025/03/19/telegram-founder-pavel-durov-says-app-now-has-1b-users-calls-whatsapp-a-cheap-watered-down-imitation'],
  ],
  en: { title: 'Telegram bot for business: what it can do in 2026 and how to start', desc: 'What a Telegram bot for business can do in 2026: answer clients, take orders and payments, run a Mini App, reply for you. New Telegram features and a plan.',
    body: `<p>A lot of customers already live in Telegram, and many businesses still answer them by hand, one message at a time. A <b>Telegram bot for business</b> takes the routine part: it answers the same questions at 3 a.m., takes a booking, sends an invoice and passes the hard cases to a person. In 2026 Telegram added several features that make bots far more useful. Here is what a bot can actually do today, what changed recently and how to start without overbuilding.</p>
<h2>Why Telegram, and when it is the right channel</h2>
<p>Telegram's founder Pavel Durov said in March 2025 that the app had passed one billion monthly active users. Telegram is especially strong in Eastern Europe, Central Asia, parts of the Middle East and among tech audiences. The honest rule: build the bot where your clients already write to you. If your customers message you on WhatsApp, start there; we covered that in <a href="/articles/whatsapp-ai-chatbot/">our WhatsApp chatbot guide</a>. If they come from a Telegram channel or group, or you sell to markets where Telegram is the default messenger, a Telegram bot is usually the fastest and cheapest automation you can launch. Unlike WhatsApp, the Telegram Bot API itself is free to use.</p>
<h2>What a Telegram bot for business can do</h2>
<figure><img src="/media/a/telegram-bot-for-business-en.svg" width="1200" height="460" alt="Diagram of four jobs a Telegram bot does for a business: answer questions 24/7, take orders and bookings into the CRM, accept payments in chat, and open a Mini App with a catalogue or booking screen" loading="lazy" decoding="async"><figcaption>Four jobs, from simple to advanced. Most businesses start with the first two.</figcaption></figure>
<ul>
<li><b>Answer.</b> Prices, opening hours, delivery areas, order status. With an AI model behind it, the bot understands free-form questions in several languages instead of forcing button menus.</li>
<li><b>Take orders and bookings.</b> A short guided form collects the name, phone, date and details, then writes the lead straight into your <a href="/articles/crm-for-small-business/">CRM</a> or a table and notifies the manager.</li>
<li><b>Get paid.</b> Telegram's payments platform for physical goods and services works with more than 20 payment providers in over 200 countries, and Telegram says it takes no commission. Digital goods and services inside Telegram are sold for Telegram Stars.</li>
<li><b>Run a Mini App.</b> When a chat is not enough, a bot can open a full screen inside Telegram: a catalogue with a cart, a booking calendar, a client account.</li>
</ul>
<h2>What changed in 2026</h2>
<p>Telegram's May 2026 update was called an "AI bot revolution", and several of its features matter for business:</p>
<ul>
<li><b>Chat Automation.</b> Any user can connect a bot to their own profile in Settings → Chat Automation and let it reply on their behalf, choosing which chats it may touch, for example only new chats. For a small business owner who sells from a personal account, that is the simplest way to get an assistant without changing the number clients already know.</li>
<li><b>Guest mode.</b> A bot can be mentioned by its @username in any private or group chat, even where it is not a member. Telegram says the bot sees only the message it was tagged in and replies to it.</li>
<li><b>Streaming replies.</b> Bots can show text as it is generated, so AI answers feel instant instead of arriving after a long pause.</li>
</ul>
<p>The Bot API kept moving in November. Version 10.4 (9 November 2026) added HTML widgets inside messages, interactive cards a bot sends in private chats, and ephemeral replies visible only to the person who pressed a button. Version 10.5 (22 November 2026) let bots change their own settings through the API and added an invite link with which a bot owner can bring up to 10 people at once into a private chat with the bot.</p>
<h2>How to start without overbuilding</h2>
<ol>
<li><b>Pick one job.</b> Look at the last 100 messages from clients and find the question or request that repeats most. That is the bot's first task.</li>
<li><b>Write the answers down.</b> Prices, rules, delivery, returns. An AI bot is only as good as the facts you give it.</li>
<li><b>Plan the handoff.</b> Decide when the bot calls a person: complaints, unusual orders, anything about money. Clients forgive a bot that says "I'll pass this to a manager"; they don't forgive one that invents an answer.</li>
<li><b>Connect it to your systems.</b> Leads to the CRM, orders to the table, payments to the account, so nothing lives only inside the chat.</li>
<li><b>Measure.</b> Count answered questions, leads and orders per week, and read the conversations the bot handled badly.</li>
</ol>
<h2>Common mistakes</h2>
<p>The usual failures are the same everywhere: a bot that only offers rigid buttons, no way to reach a human, answers that are out of date because nobody owns the knowledge base, and leads that stay in Telegram instead of reaching the sales team. Keep one person responsible for the bot's facts and review its chats every week for the first month.</p>
<p>VERGHÉTHORN builds <a href="/chatbots/">Telegram and WhatsApp bots</a>, Mini Apps and <a href="/ai-agents/">AI agents</a> that answer in your clients' languages, hand off to a manager on time and write every lead into your CRM. We share behind-the-scenes work on <a href="https://www.youtube.com/@verghethorn">YouTube</a>. Tell us what your clients ask most on the <a href="/start/">project page</a>, and we will suggest the simplest bot that pays off.</p>
<p><small>Photo: Rubaitul Azad, <a href="https://unsplash.com/photos/u4F54GIZWGI" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
  ru: { title: 'Telegram-бот для бизнеса: что умеет в 2026 году и с чего начать', desc: 'Telegram-бот для бизнеса в 2026: отвечает клиентам, принимает заявки и оплату, открывает Mini App, отвечает за вас. Новые функции Telegram и план запуска.',
    body: `<p>Многие клиенты и так сидят в Telegram, а бизнес всё ещё отвечает им вручную, по одному сообщению. <b>Telegram-бот для бизнеса</b> забирает рутину: в три часа ночи отвечает на одни и те же вопросы, записывает клиента, выставляет счёт и передаёт сложные случаи человеку. В 2026 году Telegram добавил несколько функций, которые сделали ботов заметно полезнее. Разбираем, что бот реально умеет сегодня, что изменилось за последние месяцы и как запуститься без лишних трат.</p>
<h2>Почему Telegram и когда он подходит</h2>
<p>Основатель Telegram Павел Дуров в марте 2025 года сообщил, что у приложения больше миллиарда активных пользователей в месяц. Для русскоязычной аудитории, Средней Азии и части Ближнего Востока Telegram часто основной мессенджер. Честное правило: бот нужен там, где клиенты уже вам пишут. Если пишут в WhatsApp — начинайте с него, об этом наша статья <a href="/articles/whatsapp-ai-chatbot/">про чат-бота в WhatsApp</a>. Если клиенты приходят из Telegram-канала или чата, Telegram-бот обычно самая быстрая и недорогая автоматизация. В отличие от WhatsApp, сам Bot API у Telegram бесплатный.</p>
<h2>Что умеет Telegram-бот для бизнеса</h2>
<figure><img src="/media/a/telegram-bot-for-business-ru.svg" width="1200" height="460" alt="Схема четырёх задач Telegram-бота для бизнеса: отвечать на вопросы круглосуточно, принимать заявки и запись в CRM, брать оплату в чате и открывать Mini App с каталогом или записью" loading="lazy" decoding="async"><figcaption>Четыре задачи, от простой к сложной. Большинство начинает с первых двух.</figcaption></figure>
<ul>
<li><b>Отвечать.</b> Цены, график работы, зоны доставки, статус заказа. Если за ботом стоит ИИ-модель, он понимает вопросы своими словами и на разных языках, а не заставляет нажимать кнопки.</li>
<li><b>Принимать заявки и запись.</b> Короткая анкета собирает имя, телефон, дату и детали, а потом передаёт заявку в <a href="/articles/crm-for-small-business/">CRM</a> или таблицу и уведомляет менеджера.</li>
<li><b>Брать оплату.</b> Платёжная платформа Telegram для физических товаров и услуг работает больше чем с 20 платёжными провайдерами в 200+ странах, и, по словам Telegram, комиссии он не берёт. Цифровые товары и услуги внутри Telegram продаются за Telegram Stars.</li>
<li><b>Открывать Mini App.</b> Когда чата мало, бот открывает полноценный экран прямо в Telegram: каталог с корзиной, календарь записи, личный кабинет.</li>
</ul>
<h2>Что изменилось в 2026 году</h2>
<p>Майское обновление Telegram 2026 года называлось «революцией ИИ-ботов», и несколько функций из него важны для бизнеса:</p>
<ul>
<li><b>Автоматизация чатов.</b> Любой пользователь может подключить бота к своему профилю (Настройки → Chat Automation) и разрешить ему отвечать от своего имени, выбрав, в каких чатах — например, только в новых. Для предпринимателя, который продаёт с личного аккаунта, это самый простой способ получить помощника, не меняя номер, который клиенты уже знают.</li>
<li><b>Гостевой режим.</b> Бота можно упомянуть по @username в любом личном или групповом чате, даже если он не участник. По словам Telegram, бот видит только сообщение, в котором его отметили, и ответы на него.</li>
<li><b>Ответы потоком.</b> Бот показывает текст по мере генерации, поэтому ответ ИИ появляется сразу, а не после долгой паузы.</li>
</ul>
<p>В ноябре Bot API продолжил обновляться. Версия 10.4 (9 ноября 2026) добавила HTML-виджеты прямо в сообщениях — интерактивные карточки, которые бот отправляет в личном чате, — и эфемерные ответы, которые видит только тот, кто нажал кнопку. Версия 10.5 (22 ноября 2026) позволила боту менять свои настройки через API и добавила ссылку-приглашение, по которой владелец бота может позвать в личный чат с ботом до 10 человек сразу.</p>
<h2>Как запустить бота без лишних трат</h2>
<ol>
<li><b>Выберите одну задачу.</b> Пролистайте последние 100 сообщений от клиентов и найдите вопрос или запрос, который повторяется чаще всего. С него и начинайте.</li>
<li><b>Запишите ответы.</b> Цены, правила, доставка, возвраты. ИИ-бот знает ровно столько, сколько вы ему дали.</li>
<li><b>Продумайте передачу человеку.</b> Решите, когда бот зовёт менеджера: жалобы, нестандартные заказы, всё, что касается денег. Клиент простит бота, который пишет «передам менеджеру», но не простит выдуманный ответ.</li>
<li><b>Подключите к своим системам.</b> Заявки — в CRM, заказы — в таблицу, оплаты — на счёт, чтобы ничего не оставалось только в чате.</li>
<li><b>Считайте результат.</b> Сколько вопросов закрыто, сколько заявок и заказов за неделю; читайте диалоги, где бот справился плохо.</li>
</ol>
<h2>Частые ошибки</h2>
<p>Ошибки везде одинаковые: бот умеет только жёсткие кнопки, до живого человека не достучаться, ответы устарели, потому что за базу знаний никто не отвечает, а заявки остаются в Telegram и не доходят до отдела продаж. Назначьте одного ответственного за факты бота и первый месяц раз в неделю читайте его диалоги. И не пытайтесь сразу сделать бота, который умеет всё: один хорошо работающий сценарий приносит больше, чем десять недоделанных.</p>
<p>VERGHÉTHORN делает <a href="/chatbots/">ботов для Telegram и WhatsApp</a>, Mini Apps и <a href="/ai-agents/">ИИ-агентов</a>, которые отвечают на языках ваших клиентов, вовремя зовут менеджера и записывают каждую заявку в CRM. Как мы работаем, показываем на <a href="https://www.youtube.com/@verghethorn">YouTube</a>. Расскажите на <a href="/start/">странице проекта</a>, о чём клиенты спрашивают чаще всего, и мы предложим самого простого бота, который окупится.</p>
<p><small>Фото: Rubaitul Azad, <a href="https://unsplash.com/photos/u4F54GIZWGI" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
},
{
  slug: 'automate-business-reports-ai', date: '2026-12-20', img: '/media/a/automate-business-reports-ai.webp', page: 'development',
  sources: [
    ['GoodData.AI — GoodData.AI Launches AI Reports, Using AI Agents to Grow Retention and Expansion (press release via ACCESS Newswire, 3 Dec 2026)', 'https://via.tt.se/pressmeddelande/4672047/gooddataai-launches-ai-reports-using-ai-agents-to-grow-retention-and-expansion-across-thousands-of-customers?lang=en'],
    ['Gartner — Survey Finds Only 41% of Organizations Have a Formal AI Governance Framework (14 Dec 2026)', 'https://www.gartner.com/en/newsroom/press-releases/2026-12-14-gartner-survey-finds-only-41-percent-of-organizations-have-a-formal-ai-governance-framework'],
    ['Gartner — Organizations with Successful AI Initiatives Invest Up to Four Times More in Data and Analytics Foundations (16 Apr 2026)', 'https://www.gartner.com/en/newsroom/press-releases/2026-04-16-gartner-says-organizations-with-successful-ai-initiatives-invest-up-to-four-times-more-in-data-and-analytics-foundations'],
    ['Gartner — 45% of CFOs Say Their AI Investments Lean Toward Productivity, 20% Toward Decision Quality (20 Jul 2026)', 'https://www.gartner.com/en/newsroom/press-releases/2026-07-20-gartner-survey-shows-45-percent-of-cfos-say-their-ai-investments-lean-towwards-productivity-while-20-percent-say-these-investments-lean-towards-decision-quality'],
    ['Amplitude Changelog — Dashboard Agent update: week-over-week comparison report (Feb 2026)', 'https://amplitude.com/releases/dashboard-agent-update'],
  ],
  en: { title: 'Automating business reports with AI: from spreadsheets to dashboards', desc: 'How to automate business reports with AI: move from manual spreadsheets to a live dashboard and an AI summary your team can trust. Steps, pitfalls, examples.',
    body: `<p>Every Monday someone exports sales from one system, ads from another, payments from the bank, pastes it all into a spreadsheet and spends half a day making a report nobody fully trusts. <b>Automating business reports with AI</b> fixes this: the numbers collect themselves, a dashboard updates on its own, and AI writes a short summary of what changed. Here is how it works in practice, what to do first and where companies go wrong.</p>
<h2>What “automated reporting” actually means</h2>
<p>It is three layers, and only the last one is AI:</p>
<ul>
<li><b>Data pipeline.</b> Connections to your CRM, shop, ad accounts, accounting and bank pull fresh numbers every hour or every night.</li>
<li><b>Dashboard.</b> One screen with the few figures that matter: revenue, orders, leads, cost per client, cash. It is always current, so nobody builds it by hand.</li>
<li><b>AI layer.</b> A language model reads the numbers and writes plain sentences: what went up, what went down, and the likely reason. It can also answer questions like “why did orders drop on Thursday?”.</li>
</ul>
<figure><img src="/media/a/automate-business-reports-ai-en.svg" width="1200" height="460" alt="Five-step diagram: collect data from sales, CRM, ads and bank; clean it into one table; build a dashboard that updates itself; add an AI summary of what changed and why; a person checks and sends it to the team" loading="lazy" decoding="async"><figcaption>The path from scattered spreadsheets to a report that builds itself.</figcaption></figure>
<h2>What changed in 2026: reports that explain themselves</h2>
<p>Analytics vendors are now selling the AI layer as a finished product. On 3 December 2026 GoodData.AI launched AI Reports: a company sets up one template, and AI agents investigate each client's numbers, explain what is driving performance and suggest next steps, delivered as PDF, editable PowerPoint or through an API. Notably, the company says nothing is sent until the account team approves it.</p>
<p>Product analytics tools move the same way. Amplitude's Dashboard Agent added a weekly comparison report in 2026 that shows how this week's takeaways differ from last week's, after users found the plain weekly summary repetitive. The lesson for any business: a good automated report tells you what is <i>new</i>, not the same chart again.</p>
<h2>Start with clean data, not with AI</h2>
<p>The most common mistake is buying an AI tool before the data is in order. If the CRM calls a client “Ahmed LLC” and the accounting system calls him “Ahmed Trading”, no model will add them up correctly. Gartner reported in April 2026 that organizations with successful AI initiatives invest up to four times more, as a share of revenue, in data foundations such as data quality and governance.</p>
<p>In practice that means: one list of products and clients, one definition of “a sale” and “a lead”, and every source connected automatically instead of copied by hand. This part is unglamorous, but it is where most of the value comes from. A <a href="/articles/crm-for-small-business/">CRM</a> set up properly from the start makes it much easier.</p>
<h2>Keep a person in the loop</h2>
<p>AI summaries are drafts. A model can misread a refund as a sale or invent a reason that sounds convincing. Gartner's December 2026 survey of 697 AI leaders found that 92% of organizations use AI in at least one business process, but only 41% have a formal AI governance framework. For a small company “governance” can be simple: one owner per report, a short list of metrics with fixed definitions, and a rule that a person checks the AI text before it goes to the team or a client.</p>
<h2>Measure decisions, not hours saved</h2>
<p>Saving the analyst's Monday morning is nice, but it is not the main prize. A Gartner survey published in July 2026 found that 45% of finance leaders' AI investments lean toward productivity and only 20% toward decision quality, and Gartner advises judging AI by business impact rather than hours saved. A good reporting system should make you notice a falling channel or a stuck deal days earlier.</p>
<h2>How to start in four weeks</h2>
<ol>
<li><b>Week 1.</b> List the 5–7 numbers you look at every week and where each one lives.</li>
<li><b>Week 2.</b> Connect those sources and agree on definitions; fix duplicate clients and product names.</li>
<li><b>Week 3.</b> Build one dashboard, on a phone and desktop, and drop every chart nobody opens.</li>
<li><b>Week 4.</b> Add the AI summary: a weekly email or a message in WhatsApp or Telegram with what changed and why, checked by a person.</li>
</ol>
<p>VERGHÉTHORN builds <a href="/development/">dashboards, automatic reports and AI assistants</a> on top of your existing systems, and <a href="/ai-agents/">AI agents</a> that answer questions about your numbers; tell us what you report today on the <a href="/start/">project page</a>, and follow our work on <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Photo: Carlos Muza, <a href="https://unsplash.com/photos/hpjSkU2UYSU" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
  ru: { title: 'Автоматизация отчётов с помощью ИИ: от таблиц Excel к дашбордам', desc: 'Автоматизация отчётов с ИИ: как уйти от ручных таблиц к живому дашборду и ИИ-сводке, которой можно доверять. Пошаговый план, ошибки и свежие примеры.',
    body: `<p>Каждый понедельник кто-то выгружает продажи из одной системы, рекламу из другой, платежи из банка, сводит всё в Excel и тратит полдня на отчёт, которому никто до конца не верит. <b>Автоматизация отчётов с помощью ИИ</b> решает эту проблему: цифры собираются сами, дашборд обновляется без участия людей, а искусственный интеллект пишет короткую сводку — что изменилось и почему. Разбираем, как это устроено, с чего начать и где бизнес чаще всего ошибается.</p>
<h2>Что такое автоматические отчёты на самом деле</h2>
<p>Это три слоя, и только последний — ИИ:</p>
<ul>
<li><b>Сбор данных.</b> Подключения к CRM, интернет-магазину, рекламным кабинетам, бухгалтерии и банку каждый час или каждую ночь забирают свежие цифры.</li>
<li><b>Дашборд.</b> Один экран с главными показателями: выручка, заказы, заявки, стоимость клиента, деньги на счетах. Он всегда актуален, его не нужно собирать руками.</li>
<li><b>ИИ-слой.</b> Языковая модель читает цифры и пишет обычным текстом: что выросло, что упало и в чём вероятная причина. Ей можно задать вопрос — например, «почему в четверг просели заказы?».</li>
</ul>
<figure><img src="/media/a/automate-business-reports-ai-ru.svg" width="1200" height="460" alt="Схема из пяти шагов: собрать данные из продаж, CRM, рекламы и банка; навести порядок в одной таблице; построить дашборд, который обновляется сам; добавить ИИ-сводку о том, что изменилось и почему; человек проверяет и отправляет команде" loading="lazy" decoding="async"><figcaption>Путь от разрозненных таблиц к отчёту, который собирается сам.</figcaption></figure>
<h2>Что изменилось в 2026 году: отчёты, которые объясняют себя</h2>
<p>Аналитические платформы начали продавать ИИ-слой как готовый продукт. 3 декабря 2026 года GoodData.AI запустила AI Reports: компания настраивает один шаблон, а ИИ-агенты разбирают цифры каждого клиента, объясняют, что влияет на результат, и предлагают следующие шаги. Отчёт выходит в PDF, редактируемом PowerPoint или через API. Важная деталь: по словам компании, ничего не отправляется, пока отчёт не одобрит ответственный менеджер.</p>
<p>Продуктовая аналитика движется туда же. В Dashboard Agent от Amplitude в 2026 году появилось еженедельное сравнение: чем выводы этой недели отличаются от прошлой. Причина — пользователи сочли обычную недельную сводку однообразной. Вывод для любого бизнеса: хороший автоматический отчёт показывает, что <i>нового</i>, а не тот же график ещё раз.</p>
<h2>Сначала порядок в данных, потом ИИ</h2>
<p>Самая частая ошибка — купить ИИ-сервис до того, как данные приведены в порядок. Если в CRM клиент записан как «ООО Альфа», а в бухгалтерии как «Альфа Трейд», никакая модель не сложит их правильно. В апреле 2026 года Gartner сообщил: компании с успешными ИИ-проектами вкладывают в основу — качество данных и правила работы с ними — до четырёх раз больше в доле от выручки, чем остальные.</p>
<p>На практике это значит: единый список товаров и клиентов, одно определение «продажи» и «заявки», и все источники подключены автоматически, а не копируются вручную. Работа скучная, но именно она даёт основную пользу. Проще всего, если с самого начала правильно настроена <a href="/articles/crm-for-small-business/">CRM</a>. Для старта не обязательна дорогая BI-система: часто хватает Google Таблиц или Excel, куда данные загружаются автоматически, а дашборд можно перенести на отдельную платформу позже, когда цифр станет больше.</p>
<h2>Человек остаётся в цепочке</h2>
<p>Сводка от ИИ — это черновик. Модель может принять возврат за продажу или придумать убедительную, но неверную причину. По опросу Gartner (697 руководителей ИИ-направлений, декабрь 2026), 92% организаций используют ИИ хотя бы в одном бизнес-процессе, но формальные правила работы с ИИ есть только у 41%. Малому бизнесу хватит простого: у каждого отчёта есть ответственный, у показателей — закреплённые определения, а текст ИИ проверяет человек, прежде чем он уйдёт команде или клиенту.</p>
<h2>Считайте решения, а не сэкономленные часы</h2>
<p>Сэкономленное утро аналитика — приятный бонус, но не главная цель. По опросу Gartner, опубликованному в июле 2026 года, 45% вложений финансовых директоров в ИИ направлены на производительность и только 20% — на качество решений; Gartner советует оценивать ИИ по влиянию на бизнес, а не по сэкономленным часам. Хорошая система отчётов помогает на несколько дней раньше заметить, что канал продаж проседает или сделка зависла.</p>
<h2>Как начать за четыре недели</h2>
<ol>
<li><b>Неделя 1.</b> Выпишите 5–7 цифр, которые вы смотрите каждую неделю, и где каждая из них хранится.</li>
<li><b>Неделя 2.</b> Подключите источники и договоритесь об определениях; уберите дубли клиентов и товаров.</li>
<li><b>Неделя 3.</b> Соберите один дашборд для телефона и компьютера и уберите графики, которые никто не открывает.</li>
<li><b>Неделя 4.</b> Добавьте ИИ-сводку: еженедельное письмо или сообщение в WhatsApp или Telegram — что изменилось и почему, с проверкой человеком.</li>
</ol>
<p>VERGHÉTHORN делает <a href="/development/">дашборды, автоматические отчёты и ИИ-помощников</a> поверх ваших систем, а также <a href="/ai-agents/">ИИ-агентов</a>, которые отвечают на вопросы о ваших цифрах; расскажите, какие отчёты вы собираете сейчас, на <a href="/start/">странице проекта</a>, а наши работы смотрите на <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Фото: Carlos Muza, <a href="https://unsplash.com/photos/hpjSkU2UYSU" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
},
{
  slug: 'app-or-website-small-business', date: '2026-12-19', img: '/media/a/app-or-website-phone.webp', page: 'development',
  sources: [
    ['Google Play Console Help — Developer Program announcement: December 9, 2026 (new memory and code-optimisation requirements, deadline 15 Feb 2027)', 'https://support.google.com/googleplay/android-developer/answer/19029379?hl=en'],
    ['Appbot — Google Play and App Store changes in 2026: new service fees and rollout dates (5 Mar 2026)', 'https://appbot.co/blog/google-play-app-store-changes/'],
    ['WebKit — Web Push for Web Apps on iOS and iPadOS (iOS 16.4, Home Screen web apps)', 'https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/'],
    ['Toimi — PWA vs native app in 2026: what a PWA can do on iOS (3 Oct 2026; development studio)', 'https://toimi.pro/blog/pwa-vs-native-app/'],
    ['DEV Community, Veilvex — PWA or native app for a small business in 2026: the checklist we use (Nov 2026; web studio)', 'https://dev.to/veilvex/pwa-or-native-app-for-a-small-business-in-2026-the-checklist-we-use-1d4j'],
    ['Apple Developer — Apple Developer Program membership ($99 a year)', 'https://developer.apple.com/programs/'],
    ['Apple Developer — App Store Small Business Program (15% commission)', 'https://developer.apple.com/app-store/small-business-program/'],
    ['Google Play Console Help — Get started with Play Console (US$25 one-time registration fee)', 'https://support.google.com/googleplay/android-developer/answer/6112435?hl=en'],
  ],
  en: { title: 'Mobile app, website or PWA for a small business: how to choose in 2026', desc: 'Mobile app, website or PWA for a small business? What each one can do in 2026, real store fees and rules, and a simple test to pick the right one first.',
    body: `<p>“We need an app” is one of the most common requests a small business makes, and often the most expensive mistake. Before you choose between a <b>mobile app, a website or a PWA for your small business</b>, it helps to know what each one really does in 2026, what the app stores charge and require, and which option your customers will actually use.</p>
<h2>Three options in plain words</h2>
<ul>
<li><b>Website.</b> Opens in any browser, gets found in Google, maps and AI assistants, and you can share it as a link. It is the base for almost every business.</li>
<li><b>PWA (progressive web app).</b> A website that behaves like an app: an icon on the home screen, its own window, offline pages and push notifications. No store, no review, one code base for iPhone, Android and desktop.</li>
<li><b>Native app.</b> Built for iOS and Android and installed from the App Store or Google Play. Full access to the phone: Bluetooth, NFC, background location, heavy camera work.</li>
</ul>
<figure><img src="/media/a/app-or-website-en.svg" width="1200" height="520" alt="Diagram comparing three options: a website is found in Google and maps and is the first step for everyone; a PWA adds a home-screen icon, push and offline mode for customers who return often; a native app gives store presence and Bluetooth, NFC and GPS for products that need the phone's hardware" loading="lazy" decoding="async"><figcaption>Most businesses move left to right, and many never need the last step.</figcaption></figure>
<h2>What a PWA can and cannot do on an iPhone in 2026</h2>
<p>The old argument against PWAs was “no push on iPhone”. That changed with iOS 16.4: WebKit added Web Push for web apps that the user has added to the Home Screen, plus badges on the icon. The catch: a normal Safari tab still cannot receive push, and on iOS there is no install prompt, so people add the icon through Share → Add to Home Screen. You need to show them how.</p>
<p>Some limits remain. A comparison published by the studio Toimi in October 2026 lists no Bluetooth, no NFC and no background sync for web apps on iOS, and location only while the app is open. If your product is a loyalty card that taps at the till, a fitness tracker or a delivery driver's live route, that is where native still wins.</p>
<h2>Mobile app vs website: what the stores ask in return</h2>
<p>A store app is not a one-off purchase. Apple charges a $99 annual developer membership, and Google Play a US$25 one-time registration fee. On digital goods, Apple takes 15% under its Small Business Program instead of the standard rate; in March 2026 Google announced new service fees (for example 20% on in-app purchases from new installs, plus a separate billing fee), rolling out region by region until September 2027, according to Appbot. Physical goods and services, like food delivery or a haircut booking, are not subject to store billing.</p>
<p>Then there is upkeep. On 9 December 2026 Google announced new technical requirements for Play apps (memory limits and code optimisation for larger apps) with a deadline of 15 February 2027; apps that miss it can lose visibility or new installs. Requirements like these arrive every year on both platforms, so budget for updates, not just the launch.</p>
<h2>A simple test before you spend money</h2>
<ol>
<li><b>How do new customers find you?</b> If it is search, maps or links in messengers, a fast mobile website comes first. An app does not get found in Google.</li>
<li><b>How often does one customer come back?</b> Once or twice a year: a website is enough. Weekly or monthly (booking, reordering, loyalty): a PWA or an app starts to pay off.</li>
<li><b>What would the app do that the site cannot?</b> If the honest answer is “nothing yet”, wait. If it is Bluetooth, NFC or tracking in the background, go native.</li>
<li><b>Do customers already message you?</b> Then a <a href="/articles/whatsapp-ai-chatbot/">WhatsApp or Telegram bot</a> may bring more orders than any app.</li>
</ol>
<p>This order mirrors the checklist web studio Veilvex published in November 2026: website first, a bot if clients already chat, a PWA when home-screen presence and reminders matter, native when repeat use is proven.</p>
<h2>A middle path: one code, two stores</h2>
<p>If you need a store listing but not heavy hardware, a web app can be wrapped for the App Store and Google Play with tools such as Capacitor. You keep one code base and add native pieces, like push or a QR scanner, only where needed. It is often the cheapest way to test whether customers want an app at all.</p>
<h2>Takeaway</h2>
<p>Start with a fast website that people can find. Add PWA features when customers come back every week. Build a native app when the phone's hardware is part of the product, and plan a yearly budget for store rules and updates. If you are unsure, read our guide on <a href="/articles/landing-page-vs-website/">landing page or full website</a> first.</p>
<p>VERGHÉTHORN builds <a href="/websites/">websites</a>, PWAs and mobile apps for businesses, from the first screen to store publication; tell us about your idea on the <a href="/start/">project page</a>, and see our work on <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Photo: George Lyamin, <a href="https://unsplash.com/photos/R6qJC79iUr4" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
  ru: { title: 'Приложение или сайт для малого бизнеса: что выбрать в 2026 году, и при чём тут PWA', desc: 'Приложение, сайт или PWA для малого бизнеса: что умеет каждый вариант в 2026 году, сколько берут App Store и Google Play и простой тест, с чего начать.',
    body: `<p>«Нам нужно приложение» — одна из самых частых просьб малого бизнеса и нередко самая дорогая ошибка. Прежде чем выбирать между <b>приложением и сайтом для малого бизнеса</b> (или чем-то посередине — PWA), стоит понять, что умеет каждый вариант в 2026 году, что требуют магазины приложений и чем клиенты будут пользоваться на самом деле.</p>
<h2>Три варианта простыми словами</h2>
<ul>
<li><b>Сайт.</b> Открывается в любом браузере, его находят в Google, Яндексе, на картах и в AI-поиске, им легко поделиться ссылкой. Это основа почти для любого бизнеса.</li>
<li><b>PWA (прогрессивное веб-приложение).</b> Сайт, который ведёт себя как приложение: иконка на экране, своё окно, страницы без интернета и пуш-уведомления. Без магазина и модерации, один код для iPhone, Android и компьютера.</li>
<li><b>Нативное приложение.</b> Делается под iOS и Android и ставится из App Store или Google Play. Полный доступ к телефону: Bluetooth, NFC, геолокация в фоне, сложная работа с камерой.</li>
</ul>
<figure><img src="/media/a/app-or-website-ru.svg" width="1200" height="520" alt="Схема сравнения трёх вариантов: сайт находят в Google и на картах, это первый шаг для всех; PWA добавляет иконку на экране, пуши и офлайн для тех, кто часто возвращается; нативное приложение даёт магазины приложений и Bluetooth, NFC и GPS, когда нужно «железо» телефона" loading="lazy" decoding="async"><figcaption>Обычно бизнес идёт слева направо, и многим последний шаг так и не нужен.</figcaption></figure>
<h2>Что PWA умеет на iPhone в 2026 году</h2>
<p>Главный старый аргумент против PWA — «на iPhone нет пушей». Он устарел с iOS 16.4: WebKit добавил Web Push для веб-приложений, которые пользователь добавил на экран «Домой», и бейджи на иконке. Нюанс: обычная вкладка Safari пуши по-прежнему не получает, а кнопки «Установить» на iOS нет — иконку добавляют через «Поделиться → На экран „Домой“». Покажите клиенту, как это сделать.</p>
<p>Ограничения остаются. В сравнении студии Toimi (октябрь 2026) для веб-приложений на iOS указано: нет Bluetooth, NFC и фоновой синхронизации, геолокация — только пока приложение открыто. Если ваш продукт — карта лояльности, которую прикладывают к кассе, фитнес-трекер или маршрут курьера в реальном времени, здесь всё ещё нужен натив.</p>
<h2>Приложение или сайт: что просят магазины взамен</h2>
<p>Приложение в магазине — это не разовая покупка. Apple берёт 99 долларов в год за аккаунт разработчика, Google Play — 25 долларов один раз. С цифровых товаров Apple по программе для малого бизнеса берёт 15% вместо стандартной ставки; Google в марте 2026 года объявил новые комиссии (например, 20% с покупок внутри приложения от новых установок плюс отдельная плата за платёжную систему), которые по данным Appbot вводятся по регионам до сентября 2027 года. Физические товары и услуги — доставка еды, запись на стрижку — под оплату через магазин не попадают.</p>
<p>Дальше — поддержка. 9 декабря 2026 года Google объявил новые технические требования к приложениям в Play (лимиты памяти и оптимизация кода для крупных приложений) со сроком до 15 февраля 2027 года; кто не успеет, может потерять видимость или новые установки. Такие требования приходят каждый год на обеих платформах, поэтому закладывайте бюджет на обновления, а не только на запуск.</p>
<h2>Простой тест, пока вы не потратили деньги</h2>
<ol>
<li><b>Как вас находят новые клиенты?</b> Если через поиск, карты или ссылки в мессенджерах — сначала быстрый мобильный сайт. Приложение в Google не находят.</li>
<li><b>Как часто один клиент возвращается?</b> Раз-два в год — хватит сайта. Каждую неделю или месяц (запись, повторный заказ, бонусы) — PWA или приложение начинают окупаться.</li>
<li><b>Что приложение сделает такого, чего не может сайт?</b> Если честный ответ «пока ничего» — подождите. Если Bluetooth, NFC или фоновая геолокация — делайте натив.</li>
<li><b>Клиенты уже пишут вам в мессенджеры?</b> Тогда <a href="/articles/whatsapp-ai-chatbot/">чат-бот в WhatsApp или Telegram</a> может принести больше заказов, чем любое приложение.</li>
</ol>
<p>Этот порядок совпадает с чек-листом веб-студии Veilvex (ноябрь 2026): сначала сайт, бот — если клиенты уже пишут, PWA — когда важны иконка на экране и напоминания, натив — когда повторные покупки уже доказаны.</p>
<h2>Средний путь: один код, два магазина</h2>
<p>Если нужно место в App Store и Google Play, но не нужна сложная работа с «железом», веб-приложение можно упаковать для магазинов, например с помощью Capacitor. Код остаётся один, а нативные части — пуши, сканер QR — добавляются только там, где нужны. Часто это самый дешёвый способ проверить, нужно ли клиентам приложение вообще.</p>
<h2>Итог</h2>
<p>Начните с быстрого сайта, который находят. Добавьте возможности PWA, когда клиенты возвращаются каждую неделю. Делайте нативное приложение, когда возможности телефона — часть продукта, и заложите ежегодный бюджет на требования магазинов и обновления. И учтите сроки: сайт и PWA публикуются сразу, а каждая версия приложения перед выходом в магазин проходит проверку Apple и Google. Если сомневаетесь, начните с нашего разбора <a href="/articles/landing-page-vs-website/">лендинг или сайт</a>.</p>
<p>VERGHÉTHORN делает <a href="/websites/">сайты</a>, PWA и мобильные приложения для бизнеса — от первого экрана до публикации в магазинах; расскажите об идее на <a href="/start/">странице проекта</a>, а наши работы — на <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Фото: George Lyamin, <a href="https://unsplash.com/photos/R6qJC79iUr4" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
},
{
  slug: 'explainer-video-product-app', date: '2026-12-18', img: '/media/a/explainer-video-product-app.webp', page: 'design',
  sources: [
    ['Motion The Agency — Product demo video best practices: lessons from 1,750 B2B demos (4 Nov 2026, updated 30 Nov 2026; agency study of YouTube engagement)', 'https://www.motiontheagency.com/blog/product-demo-video-best-practices'],
    ['Wyzowl — Video Marketing Statistics 2026 (survey of marketers and consumers, late 2025; video production company)', 'https://wyzowl.com/video-marketing-statistics/'],
    ['Wistia — State of Video Report 2026 (22 Apr 2026; 900+ professionals, 13M+ videos)', 'https://wistia.com/blog/video-marketing-statistics'],
    ['Wistia — How to choose the right marketing video length for any goal (1 Jul 2025)', 'https://wistia.com/blog/optimal-video-length'],
  ],
  en: { title: 'Explainer video for a product or app: length, script and what works in 2026', desc: 'How to make an explainer video for a product or app: the right length, a 5-step script, animation vs live action vs screen recording, and the mistakes that kill results.',
    body: `<p>People rarely read a feature list. They press play. An <b>explainer video for a product or app</b> shows in about a minute what the thing does, who it is for and why it is worth trying. Done well, it works on the homepage, in the app store, in ads and in sales emails. Here is what fresh 2026 data says about length, structure and format, and how to brief one.</p>
<h2>Why an explainer video still pays off</h2>
<p>In Wyzowl's 2026 survey, 96% of consumers said they had watched an explainer video to learn about a product or service, and 80% said a video had convinced them to buy or download software or an app. Asked how they prefer to learn about a product, 63% chose a short video; reading an article came a distant second at 12%. Wyzowl makes videos itself, so treat the numbers as a strong signal rather than a law of nature.</p>
<p>There is still room to stand out. A November 2026 study by Motion The Agency looked at 1,019 SaaS homepages and found that 78.3% had no video at all.</p>
<h2>How long should an explainer video be?</h2>
<p>For a first impression, 60 to 90 seconds is the sweet spot. In Wyzowl's survey, 51% of marketers named 30–60 seconds as the most effective length, and 71% chose something between 30 seconds and 2 minutes. Motion's analysis of 1,750 B2B demos points the same way: only 11% of demos under 30 seconds reached the top quarter for engagement, against 27% of 60–90 second demos. Their advice: 30–60 seconds for a single feature, 90 seconds or more for a complex product.</p>
<p>Longer has a place too. Wistia's data shows viewers usually watch more than half of educational videos that run 1–5 minutes, while detailed walkthroughs of 5–30 minutes suit people already deep in research. The catch is the same at every length: many viewers leave around the middle, so the key message belongs in the first half.</p>
<h2>A simple script structure</h2>
<figure><img src="/media/a/explainer-video-product-app-en.svg" width="1200" height="520" alt="Diagram of a 60–90 second explainer: hook in the first 5 seconds, problem until 20 seconds, solution with the product in action until 60, proof until 75, and one clear call to action at the end" loading="lazy" decoding="async"><figcaption>Five beats. The product appears early and the ending asks for one thing.</figcaption></figure>
<ol>
<li><b>Hook.</b> Open with a question or the viewer's pain, not your logo. In Motion's sample, demos that opened with a question reached the top quarter 40% of the time, against 26% overall.</li>
<li><b>Problem.</b> Show the viewer's real day: the spreadsheet that never adds up, the missed delivery, the queue.</li>
<li><b>Solution.</b> The product in action, one key task from start to finish.</li>
<li><b>Proof.</b> One result, number or short customer line you can back up.</li>
<li><b>Action.</b> One next step: download, start a trial or book a demo. In the same study, 54% of voiced demos ended without a clear call to action.</li>
</ol>
<p>Write the voice-over for the viewer. Motion found 81% of demos said “you” more than “we”, at a median pace of about 135 words a minute, so a 60-second script is roughly 130 words. If you prepare the task carefully, the work goes faster; our guide to <a href="/articles/video-production-brief/">writing a video production brief</a> helps.</p>
<h2>Animation, live action or screen recording?</h2>
<p>Wyzowl reports that among businesses making videos, 51% mostly use live action, 23% animation and 19% screen recordings. Each fits a different job:</p>
<ul>
<li><b>Animation and motion design</b> explain abstract ideas, data flows and services you cannot film. Viewers notice good animation: Motion counted praise for animation in YouTube comments 2.4 times as often as praise for a clear explanation.</li>
<li><b>Screen recording</b>, polished with zooms and highlights, is the most honest way to show a real app interface. Update it when the product changes.</li>
<li><b>Live action</b> builds trust for physical products and services where people and places matter.</li>
<li><b>A mix</b> works best for many brands: a filmed scene for the problem, a clean interface or 3D shot for the solution.</li>
</ul>
<h2>Where to use one video</h2>
<p>One master video can be cut into a homepage version, a 15–30 second ad, an app store preview and vertical clips for Reels and Shorts; we covered formats in <a href="/articles/vertical-video-for-business/">vertical video for business</a>. Add captions: many people watch on mute. Measure what the video is for, such as sign-ups or demo requests, not only views.</p>
<h2>Takeaway</h2>
<p>Aim for 60–90 seconds, lead with the viewer's problem, show the product working early and close with one clear action. Pick the format that shows your product most honestly, and plan the cut-downs before you start.</p>
<p>VERGHÉTHORN creates <a href="/product-design/">product design and 3D visuals</a>, motion graphics and <a href="/commercials/">commercials</a> for apps and products; behind-the-scenes and new work are on <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Photo: Compagnons, <a href="https://unsplash.com/photos/4UGmm3WRUoQ" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
  ru: { title: 'Объясняющее видео для продукта или приложения: длина, сценарий, формат', desc: 'Как сделать объясняющее видео (эксплейнер) для продукта или приложения: оптимальная длина, сценарий из 5 шагов, анимация или съёмка и ошибки, которые губят результат.',
    body: `<p>Список функций читают редко — видео включают сразу. <b>Объясняющее видео для продукта или приложения</b> (его ещё называют эксплейнером) за минуту показывает, что умеет продукт, кому он нужен и почему стоит попробовать. Хорошее видео работает везде: на главной сайта, в магазине приложений, в рекламе и в письмах отдела продаж. Разбираем по свежим данным 2026 года, какой длины делать ролик, как построить сценарий и какой формат выбрать.</p>
<h2>Зачем бизнесу объясняющее видео</h2>
<p>В опросе Wyzowl за 2026 год 96% потребителей сказали, что смотрели объясняющее видео, чтобы разобраться в продукте или услуге, а 80% — что видео убедило их купить или скачать программу или приложение. На вопрос, как удобнее всего узнавать о продукте, 63% выбрали короткое видео, и лишь 12% — статью. Wyzowl сама производит видео, поэтому цифры стоит воспринимать как сильный сигнал, а не как закон природы.</p>
<p>При этом место для конкуренции ещё есть: в ноябрьском исследовании Motion The Agency из 1019 главных страниц SaaS-сервисов у 78,3% не было ни одного видео.</p>
<h2>Какой длины должен быть эксплейнер</h2>
<p>Для первого знакомства лучше всего 60–90 секунд. В опросе Wyzowl 51% маркетологов назвали самой эффективной длину 30–60 секунд, а 71% — от 30 секунд до 2 минут. Анализ 1750 B2B-демо от Motion говорит о том же: в лучшую четверть по вовлечённости попали лишь 11% роликов короче 30 секунд и 27% роликов на 60–90 секунд. Их совет: 30–60 секунд для одной функции и от 90 секунд для сложного продукта.</p>
<p>Длинным роликам тоже есть место. По данным Wistia, обучающие видео на 1–5 минут обычно досматривают больше чем до половины, а подробные разборы на 5–30 минут подходят тем, кто уже выбирает решение. Правило одно для любой длины: многие уходят примерно на середине, поэтому главное нужно сказать в первой половине.</p>
<h2>Сценарий из пяти шагов</h2>
<figure><img src="/media/a/explainer-video-product-app-ru.svg" width="1200" height="520" alt="Схема объясняющего видео на 60–90 секунд: крючок в первые 5 секунд, проблема до 20-й секунды, решение с продуктом в деле до 60-й, доказательство до 75-й и один понятный призыв к действию в конце" loading="lazy" decoding="async"><figcaption>Пять шагов. Продукт появляется рано, а финал просит об одном действии.</figcaption></figure>
<ol>
<li><b>Крючок.</b> Начните с вопроса или боли зрителя, а не с логотипа. В выборке Motion ролики, открывавшиеся вопросом, попадали в лучшую четверть в 40% случаев против 26% в среднем.</li>
<li><b>Проблема.</b> Покажите реальный день зрителя: таблицу, которая не сходится, сорванную доставку, очередь.</li>
<li><b>Решение.</b> Продукт в деле: одна ключевая задача от начала до конца.</li>
<li><b>Доказательство.</b> Один результат, цифра или короткий отзыв клиента, за который вы ручаетесь.</li>
<li><b>Действие.</b> Один следующий шаг: скачать, начать пробный период или записаться на демо. В том же исследовании 54% роликов с закадровым голосом заканчивались без понятного призыва.</li>
</ol>
<p>Текст пишите для зрителя: «вы» чаще, чем «мы». Медианный темп диктора в выборке Motion — около 135 слов в минуту, то есть на 60 секунд нужно примерно 130 слов английского текста; по-русски слова длиннее, так что текста выйдет чуть меньше. Чем точнее задание, тем быстрее работа — поможет наша статья о том, <a href="/articles/video-production-brief/">как составить бриф на видео</a>.</p>
<h2>Анимация, съёмка или запись экрана</h2>
<p>По данным Wyzowl, среди компаний, которые делают видео, 51% в основном снимают живое видео, 23% делают анимацию и 19% — записи экрана. У каждого формата своя задача:</p>
<ul>
<li><b>Анимация и моушн-дизайн</b> объясняют абстрактные идеи, потоки данных и услуги, которые нельзя снять. Хорошую анимацию замечают: в комментариях на YouTube Motion насчитали похвалу анимации в 2,4 раза чаще, чем похвалу понятному объяснению.</li>
<li><b>Запись экрана</b> с приближениями и подсветкой — самый честный способ показать интерфейс приложения. Обновляйте её, когда меняется продукт.</li>
<li><b>Живая съёмка</b> вызывает доверие у физических товаров и услуг, где важны люди и место.</li>
<li><b>Сочетание</b> часто работает лучше всего: снятая сцена для проблемы, чистый интерфейс или 3D для решения.</li>
</ul>
<h2>Где использовать одно видео</h2>
<p>Из одного основного ролика можно сделать версию для сайта, рекламу на 15–30 секунд, превью для App Store и Google Play и вертикальные клипы для Reels и Shorts — о форматах мы писали в статье <a href="/articles/vertical-video-for-business/">вертикальное видео для бизнеса</a>. Добавьте субтитры: многие смотрят без звука. Измеряйте то, ради чего делали видео — регистрации или заявки на демо, а не только просмотры.</p>
<h2>Итог</h2>
<p>Ориентируйтесь на 60–90 секунд, начинайте с проблемы зрителя, показывайте продукт в деле как можно раньше и заканчивайте одним понятным действием. Выбирайте формат, который честнее всего показывает ваш продукт, и продумайте короткие версии заранее.</p>
<p>VERGHÉTHORN делает <a href="/product-design/">продуктовый дизайн и 3D-визуализацию</a>, моушн-графику и <a href="/commercials/">рекламные ролики</a> для приложений и продуктов; съёмки и новые работы мы показываем на <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Фото: Compagnons, <a href="https://unsplash.com/photos/4UGmm3WRUoQ" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
},
{
  slug: 'ai-voice-agent-phone-calls', date: '2026-12-17', img: '/media/a/ai-voice-agent-phone-calls.webp', page: 'agents',
  sources: [
    ['Invoca (PR Newswire via Yahoo Finance) — AI agent calls to businesses jump 158% (16 Dec 2026, paid press release)', 'https://finance.yahoo.com/technology/ai/articles/ai-agent-calls-businesses-jump-140000717.html'],
    ['Forbes — OpenAI tests ChatGPT Dots feature that can make phone calls for you (11 Dec 2026)', 'https://www.forbes.com/sites/anishasircar/2026/12/11/openai-tests-new-feature-that-can-make-phone-calls-for-you/'],
    ['TechCrunch — AgentPhone raises $4.5M to give AI agents their own phone numbers (9 Dec 2026)', 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/'],
    ['Bland — AI phone agent laws, December 2026: FCC ruling on AI voices, EU AI Act Article 50 (4 Dec 2026, vendor overview)', 'https://www.bland.ai/resources/ai-phone-agent-laws-2026'],
    ['MTS Redspot — AI voice agents for business: which tasks to hand over (17 Sep 2026)', 'https://media.mts.ru/business/214863-ai-voice-agenty-dlya-biznesa'],
  ],
  en: { title: 'AI voice agent for phone calls: what it can handle for your business', desc: 'An AI voice agent that answers phone calls: what it handles well, when a human must take over, disclosure rules and how to launch a pilot without losing clients.',
    body: `<p>Missed calls are lost clients. A receptionist cannot answer at 11 pm, during lunch or when three people ring at once. An <b>AI voice agent for phone calls</b> picks up every time, understands normal speech, books, answers and qualifies, and passes the call to a person when it should. Here is what it can really do today, where it still needs a human, and how to start without risking your reputation.</p>
<figure><img src="/media/a/ai-voice-agent-phone-calls-en.svg" width="1200" height="520" alt="Diagram: a call comes in at any hour, the AI voice agent understands speech and intent, acts in the CRM, calendar or order system, and resolves the request with an answer, booking or lead; complaints and tricky cases go to a human with full context" loading="lazy" decoding="async"><figcaption>One call, four steps. The handover to a human is part of the design, not a failure.</figcaption></figure>
<h2>What changed in December 2026</h2>
<p>Phone calls are becoming a channel where AI sits on both ends. On 11 December Forbes reported that OpenAI is testing a feature that lets ChatGPT's Dots agent place calls for users; the team says a Dot "will always disclose itself as an AI assistant". Two days earlier TechCrunch covered AgentPhone, a startup that gives AI agents their own phone numbers and says it already handles over a million calls and texts a day.</p>
<p>And businesses are already getting calls from bots. In a December study Invoca, which sells call software, reported that calls from personal AI agents to its customers grew 158% between January and November 2026. The share is still tiny, about 1.3 calls in 10,000, but it is growing fast. Invoca's advice is simple: answer agents like customers.</p>
<h2>What an AI phone agent handles well</h2>
<p>A modern voice agent is not the old “press 1 for sales” menu. It keeps the context of the conversation, asks clarifying questions and picks out names, dates, order numbers and amounts. Tasks that work best are repeatable and have a clear result:</p>
<ul>
<li><b>Questions</b> about hours, addresses, services, delivery and documents.</li>
<li><b>Bookings</b>: new appointments, confirmations and reschedules for clinics, salons, schools, hotels and service companies.</li>
<li><b>Order status</b> checks, pulled live from your system.</li>
<li><b>Lead qualification</b>: budget, location, timing, with a ready card in your CRM.</li>
<li><b>After-hours calls</b>, so nobody hears silence at night or on weekends.</li>
<li><b>Reminders and short surveys</b>, where the rules allow outbound calls.</li>
</ul>
<h2>When a person must take over</h2>
<p>A good agent knows its limits. Complaints and conflicts, refunds and contract changes, calls with strong emotions, unusual B2B negotiations and cases where the data does not add up belong to a human. Design the handover from day one: which trigger words send the call to a person, which department gets it, what the agent passes along so the client does not repeat everything, and what happens if nobody is free.</p>
<h2>Rules: tell people they are talking to AI</h2>
<p>Laws are catching up with voice AI. According to a December 2026 legal overview by Bland, in the US the FCC ruled in 2024 that AI-generated voices count as “artificial” voices under the TCPA, so automated outbound calls need proper consent. In the EU, Article 50 of the AI Act applies from 2 August 2026: people must be informed that they are interacting with an AI system. Several US states add their own disclosure rules. This is not legal advice, so check the rules in your country, but the practical answer is the same everywhere: the agent introduces itself as an AI assistant, asks for consent where needed and respects “stop calling me”.</p>
<h2>How to launch without losing clients</h2>
<ol>
<li><b>Pick one scenario</b> with enough calls and a low cost of error, such as bookings or after-hours questions.</li>
<li><b>Collect the facts</b>: prices, hours, FAQs, policies. The agent answers only from what you give it.</li>
<li><b>Connect your tools</b>: telephony, CRM, calendar or booking system.</li>
<li><b>Test real life</b>: noise, accents, interruptions, long pauses, people who change their mind.</li>
<li><b>Run a pilot</b> on part of the traffic or only after hours, then read the transcripts and improve.</li>
</ol>
<p>Measure completed requests, the share of calls passed to people and why, repeat calls and client satisfaction. If you already use a WhatsApp bot, the same knowledge base can power the voice agent; we explained that side in <a href="/articles/whatsapp-ai-chatbot/">AI chatbot for WhatsApp Business</a>.</p>
<h2>Takeaway</h2>
<p>Start small, be honest that it is AI, and keep a fast path to a human. Done this way, a voice agent answers every call and frees your team for the conversations that need a person.</p>
<p>VERGHÉTHORN designs <a href="/ai-agents/">AI agents</a> with a voice and character that fit your brand; you can talk to ours on the home page, and we show new work on <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Photo: Julian Hochgesang, <a href="https://unsplash.com/photos/Dkn8-zPIbwo" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
  ru: { title: 'Голосовой ИИ-агент для звонков: что он умеет и как внедрить в бизнес', desc: 'Голосовой ИИ-агент для входящих звонков: какие задачи берёт на себя, когда нужен человек, что с законом и согласием, как запустить пилот без потери клиентов.',
    body: `<p>Пропущенный звонок — это потерянный клиент. Администратор не ответит в 23:00, в обед или когда звонят трое сразу. <b>Голосовой ИИ-агент для звонков</b> берёт трубку всегда: понимает обычную речь, записывает, отвечает, квалифицирует заявку и переводит звонок на человека, когда это нужно. Разбираем, что он реально умеет сегодня, где без сотрудника не обойтись и как запустить его без риска для репутации.</p>
<figure><img src="/media/a/ai-voice-agent-phone-calls-ru.svg" width="1200" height="520" alt="Схема: звонок в любое время, голосовой ИИ-агент понимает речь и запрос, работает с CRM, календарём или заказами и решает задачу — ответ, запись или заявка; жалобы и сложные случаи уходят человеку вместе с контекстом" loading="lazy" decoding="async"><figcaption>Один звонок — четыре шага. Перевод на человека — часть сценария, а не сбой.</figcaption></figure>
<h2>Что изменилось в декабре 2026</h2>
<p>Телефон становится каналом, где ИИ стоит на обоих концах линии. 11 декабря Forbes написал, что OpenAI тестирует функцию, с которой агент ChatGPT Dots сам звонит по поручению пользователя; в команде обещают, что агент всегда представляется ИИ-ассистентом. За два дня до этого TechCrunch рассказал о стартапе AgentPhone, который выдаёт ИИ-агентам собственные номера и, по его словам, обрабатывает больше миллиона звонков и сообщений в день.</p>
<p>Бизнесу уже звонят боты. В декабрьском исследовании Invoca (компания продаёт софт для звонков) сообщила, что звонков от личных ИИ-агентов её клиентам с января по ноябрь 2026 года стало на 158% больше. Доля пока мала — около 1,3 звонка на 10 000, — но растёт быстро. Совет Invoca простой: отвечать таким агентам так же внимательно, как живым клиентам, ведь за ботом стоит реальный покупатель.</p>
<h2>Какие задачи голосовой агент закрывает хорошо</h2>
<p>Современный голосовой агент — это не «нажмите 1, чтобы связаться с отделом продаж». Он помнит контекст разговора, задаёт уточняющие вопросы и вытаскивает из речи имена, даты, номера заказов и суммы. Лучше всего работают повторяющиеся задачи с понятным результатом:</p>
<ul>
<li><b>Ответы на вопросы</b>: график, адреса, услуги, доставка, документы.</li>
<li><b>Запись</b>: новые визиты, подтверждение и перенос — клиники, салоны, школы, отели, сервисы.</li>
<li><b>Статус заказа</b> — данные берутся из вашей системы в реальном времени.</li>
<li><b>Квалификация заявок</b>: бюджет, район, сроки и готовая карточка в CRM.</li>
<li><b>Звонки в нерабочее время</b> — ночью и в выходные клиент не слышит тишину.</li>
<li><b>Напоминания и короткие опросы</b> — там, где закон разрешает исходящие звонки.</li>
</ul>
<h2>Когда нужен живой сотрудник</h2>
<p>Хороший агент знает свои границы. Жалобы и конфликты, возвраты и изменения договора, эмоционально тяжёлые разговоры, нестандартные B2B-переговоры и случаи, когда данные не сходятся, — это работа человека. Правила перевода продумывают с первого дня: какие слова сразу переводят звонок на сотрудника, в какой отдел, что агент передаёт вместе со звонком, чтобы клиент не повторял всё заново, и что делать, если все заняты.</p>
<h2>Закон и честность: говорите, что это ИИ</h2>
<p>Регулирование догоняет голосовой ИИ. В ЕС с 2 августа 2026 года действует статья 50 AI Act: человек должен знать, что разговаривает с ИИ. В США регулятор FCC ещё в 2024 году отнёс голоса, созданные ИИ, к «искусственным» голосам по закону TCPA, поэтому для автоматических исходящих звонков нужно согласие. В России, как напоминает обзор МТС, важны 152-ФЗ о персональных данных (хранение на серверах в России) и статья 18 закона о рекламе: для рекламных звонков нужно согласие абонента. Это не юридическая консультация, но практический вывод один: агент представляется ИИ-помощником, спрашивает согласие, где это нужно, и выполняет просьбу «больше не звонить».</p>
<h2>Как запустить и не потерять клиентов</h2>
<ol>
<li><b>Выберите один сценарий</b> с достаточным потоком звонков и низкой ценой ошибки: запись или вопросы в нерабочее время.</li>
<li><b>Соберите факты</b>: цены, график, частые вопросы, правила. Агент отвечает только по тому, что вы дали.</li>
<li><b>Подключите системы</b>: телефонию (АТС), CRM, календарь или систему записи.</li>
<li><b>Проверьте в реальных условиях</b>: шум, акценты, перебивания, паузы, люди, которые передумали.</li>
<li><b>Запустите пилот</b> на части звонков или только в нерабочее время, читайте расшифровки и улучшайте.</li>
</ol>
<h2>Голос и характер — тоже часть бренда</h2>
<p>Клиент слышит агента раньше, чем видит ваш сайт или офис. Поэтому важно не только, что он говорит, но и как: спокойно или бодро, официально или по-дружески, на «вы» или на «ты». Голос, темп речи и короткое приветствие стоит подобрать под аудиторию, а агенту дать понятные запреты: не обещать сроки, не называть цены, которых нет в базе, не спорить с клиентом.</p>
<p>Смотрите на долю решённых обращений, долю переводов на людей и их причины, повторные звонки и оценки клиентов. Если у вас уже есть бот в WhatsApp, та же база знаний подойдёт и голосовому агенту — об этом мы писали в статье <a href="/articles/whatsapp-ai-chatbot/">чат-бот с ИИ для WhatsApp</a>.</p>
<h2>Итог</h2>
<p>Начните с малого, честно говорите, что это ИИ, и оставьте быстрый путь к человеку. Тогда голосовой агент отвечает на каждый звонок, а команда занимается разговорами, где действительно нужен человек.</p>
<p>VERGHÉTHORN создаёт <a href="/ai-agents/">ИИ-агентов</a> с голосом и характером под ваш бренд — с нашим можно поговорить на главной странице, а новые работы мы показываем на <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Фото: Julian Hochgesang, <a href="https://unsplash.com/photos/Dkn8-zPIbwo" rel="nofollow noopener" target="_blank">Unsplash</a></small></p>` },
},
{
  slug: 'landing-page-vs-website', date: '2026-12-16', img: '/media/a/landing-page-vs-website.webp', page: 'websites',
  sources: [
    ['Sostav (KLEVER LAB blog) — Landing page or corporate website: the traffic channel decides, not the budget (14 Sep 2026)', 'https://www.sostav.ru/blogs/287235/108461'],
    ['Bitrix24 Journal — What should a business choose: a landing page or a website (21 Sep 2026)', 'https://www.bitrix24.ru/journal/landing-page-vs-website/'],
    ['Leadpages — Landing page conversion benchmarks 2026, citing Unbounce data (updated 14 Oct 2026)', 'https://www.leadpages.com/blog/landing-page-conversion-benchmarks-2026'],
    ['Whitehat SEO — What is a landing page? Landing page vs homepage (3 Feb 2026)', 'https://whitehat-seo.co.uk/blog/what-is-a-landing-page'],
    ['Hostinger — Landing page statistics for 2026 (updated 9 Nov 2026)', 'https://www.hostinger.com/my/tutorials/landing-page-statistics/'],
  ],
  en: { title: 'Landing page or company website: which one does your business need?', desc: 'Landing page or company website? A plain comparison: what each one does, where your traffic comes from, timelines, SEO and when a business needs both.',
    body: `<p>“Do we need a landing page or a full website?” is one of the first questions we hear when someone wants to go online. The honest answer is not about budget. It depends on what you sell, how many offers you have and, above all, where your visitors will come from. Here is a plain comparison of a <b>landing page vs a company website</b>, so you can choose before you pay anyone.</p>
<figure><img src="/media/a/landing-page-vs-website-en.svg" width="1200" height="560" alt="Comparison: a landing page is one page with one offer and one action, live in days, best for ads and launches; a company website has several pages such as services, cases and blog, live in weeks, best for search traffic and trust" loading="lazy" decoding="async"><figcaption>Two tools for two jobs. Many businesses end up using both.</figcaption></figure>
<h2>What is the difference?</h2>
<p>A <b>landing page</b> is a single page built for one marketing goal: book a call, order a product, sign up for an event. It has one offer, one main button and usually little or no navigation, so nothing distracts the visitor.</p>
<p>A <b>company website</b> is a set of pages under one domain: home, services, cases, about, contacts, often a blog. Its job is broader. It explains who you are, earns trust and gives search engines many pages to show for many different questions.</p>
<h2>Start with your traffic, not your budget</h2>
<p>A useful rule from a September 2026 column on Sostav: the format follows the traffic channel. We agree, and in practice it looks like this:</p>
<ul>
<li><b>Paid ads</b> (Google, Meta, TikTok): a landing page almost always wins. The ad promises one thing, the page delivers exactly that.</li>
<li><b>Search</b> (people find you on Google): you need many pages, one for each group of questions. A single page can only rank for a few narrow phrases.</li>
<li><b>Social and content:</b> sections, articles and cases give people something to share and come back to.</li>
<li><b>Direct visits and referrals:</b> people who already heard of you type your name and expect a proper company website.</li>
</ul>
<p>If all your traffic will be paid, a landing page can serve you for a long time. If you plan to grow from search, a one-pager hits a ceiling within months.</p>
<h2>When a landing page is the right choice</h2>
<ul>
<li>You sell one to three products or one service.</li>
<li>You are launching something and want to test demand fast.</li>
<li>You run an ad campaign, an event, a seasonal offer or a pre-order.</li>
<li>You need leads now, and a full site can wait.</li>
</ul>
<p>For context, the Unbounce benchmark that Leadpages and other 2026 guides cite puts the median landing page conversion rate at about 6.6% across industries. Treat it as a reference point, not a promise: results vary widely by niche, offer and traffic source.</p>
<h2>When you need a company website</h2>
<ul>
<li>You have many services or products, or several audiences.</li>
<li>Clients compare you with competitors and need cases, team and reviews before they trust you. This is typical for B2B, clinics, real estate, education and hotels.</li>
<li>You want steady traffic from Google and Yandex, not only from ads.</li>
<li>You plan to publish news, articles or a portfolio regularly.</li>
</ul>
<p>A website takes longer: weeks rather than days, because there is more content to write and more pages to design and test. We described the full path in <a href="/articles/order-business-website/">how to order a business website</a>.</p>
<h2>The common answer: both</h2>
<p>For most growing businesses the best setup is a hybrid. The company website lives on your main domain and works for search and trust. Separate landing pages are built for each campaign, product launch or season, and each one matches its ad exactly. Guides from Sostav and Whitehat SEO recommend the same thing: do not send paid traffic to your homepage, and do not expect one landing page to carry your SEO.</p>
<h2>Quick checklist before you decide</h2>
<ol>
<li>Where will most visitors come from in the next six months?</li>
<li>How many offers do you need to explain?</li>
<li>Do clients need proof (cases, reviews, team) before they buy?</li>
<li>How soon do you need to start getting requests?</li>
<li>Who will add new pages and texts later?</li>
</ol>
<p>Four answers pointing to “ads, one offer, now” mean a landing page. Answers pointing to “search, many services, trust” mean a website. Mixed answers usually mean both, in that order: a landing page first for quick results, then the website around it.</p>
<p>VERGHÉTHORN designs and builds landing pages and company websites, with our own video and photography when the page needs it. Show us your idea on the <a href="/websites/">websites page</a> or <a href="/start/">start a project</a>, and we will tell you honestly which format fits. Behind-the-scenes and new work go out on <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Cover photo: Hal Gatewood, <a href="https://unsplash.com/photos/tZc3vjPCk-Q" rel="nofollow noopener" target="_blank">Unsplash</a>.</small></p>` },
  ru: { title: 'Лендинг или сайт компании: что выбрать бизнесу', desc: 'Лендинг или многостраничный сайт? Простое сравнение: что делает каждый формат, откуда придёт трафик, сроки запуска, SEO и когда бизнесу нужно и то и другое.',
    body: `<p>«Нам нужен лендинг или полноценный сайт?» — один из первых вопросов, который задают, когда бизнес выходит в интернет. Честный ответ зависит не от бюджета. Он зависит от того, что вы продаёте, сколько у вас предложений и, главное, откуда к вам придут люди. Разбираем простыми словами, <b>что выбрать: лендинг или сайт компании</b>, чтобы решить до того, как платить подрядчику.</p>
<figure><img src="/media/a/landing-page-vs-website-ru.svg" width="1200" height="560" alt="Сравнение: лендинг — одна страница, одно предложение, одно действие, запуск за дни, подходит для рекламы и запуска; сайт компании — много страниц: услуги, кейсы, блог, запуск за недели, подходит для поиска и доверия" loading="lazy" decoding="async"><figcaption>Два инструмента для двух задач. Многим бизнесам в итоге нужны оба.</figcaption></figure>
<h2>Чем отличается лендинг от сайта</h2>
<p><b>Лендинг</b> — одна страница под одну маркетинговую цель: записаться, купить, оставить заявку. На ней одно предложение, одна главная кнопка и почти нет меню, чтобы человек не отвлекался.</p>
<p><b>Сайт компании</b> (многостраничный, корпоративный) — набор страниц на одном домене: главная, услуги, кейсы, о компании, контакты, часто блог. Его задача шире: объяснить, кто вы, вызвать доверие и дать поисковикам много страниц под разные запросы.</p>
<h2>Сначала трафик, потом бюджет</h2>
<p>В колонке на Sostav (сентябрь 2026) хорошо сформулировано: формат определяет канал трафика. На практике это выглядит так:</p>
<ul>
<li><b>Контекстная и таргетированная реклама</b> (Яндекс Директ, Google, соцсети): лендинг почти всегда выигрывает. Объявление обещает одно, страница даёт ровно это.</li>
<li><b>Поиск</b> (вас находят в Яндексе и Google): нужно много страниц, по одной на группу запросов. Одна страница выйдет в топ разве что по узким низкочастотным фразам.</li>
<li><b>Соцсети и контент:</b> разделы, статьи и кейсы дают повод поделиться и вернуться.</li>
<li><b>Прямые заходы и рекомендации:</b> человек уже слышал о вас, вбивает название и ждёт нормальный сайт компании.</li>
</ul>
<p>Если весь трафик будет платным, лендинга может хватить надолго. Если планируете расти из поиска, одностраничник упрётся в потолок через несколько месяцев.</p>
<h2>Когда лучше лендинг</h2>
<ul>
<li>Вы продаёте один–три товара или одну услугу.</li>
<li>Запускаете новый продукт и хотите быстро проверить спрос.</li>
<li>Ведёте рекламную кампанию, продаёте билеты на мероприятие, сезонное предложение или предзаказ.</li>
<li>Заявки нужны сейчас, а полноценный сайт может подождать.</li>
</ul>
<p>Для ориентира: по данным Unbounce, на которые ссылаются Leadpages и другие обзоры 2026 года, медианная конверсия лендингов по всем отраслям — около 6,6%. Это точка отсчёта, а не обещание: цифры сильно зависят от ниши, оффера и источника трафика. В журнале Битрикс24 называют обычный разброс 2–15%.</p>
<h2>Когда нужен сайт компании</h2>
<ul>
<li>У вас много услуг или товаров либо несколько разных аудиторий.</li>
<li>Клиенты сравнивают вас с конкурентами и до покупки хотят видеть кейсы, команду и отзывы. Так обычно в B2B, медицине, недвижимости, образовании и отелях.</li>
<li>Нужен стабильный поток из Яндекса и Google, а не только из рекламы.</li>
<li>Вы собираетесь регулярно публиковать новости, статьи или портфолио.</li>
</ul>
<p>Сайт делается дольше — неделями, а не днями: больше текстов, страниц и проверок. Весь путь мы разобрали в статье <a href="/articles/order-business-website/">«Как заказать сайт для бизнеса»</a>.</p>
<h2>Частый ответ: и то и другое</h2>
<p>Для растущего бизнеса обычно лучше гибрид. Сайт компании живёт на основном домене и работает на поиск и доверие. Под каждую кампанию, запуск или сезон делают отдельный лендинг, который точно совпадает с рекламой. Это же советуют и Sostav, и британское агентство Whitehat SEO: не вести платный трафик на главную и не ждать, что один лендинг вытянет SEO.</p>
<h2>Что важно в любом формате</h2>
<p>Лендинг или сайт — правила хорошей страницы общие. Большинство людей откроют её с телефона: в обзоре Leadpages со ссылкой на Unbounce доля мобильных посетителей лендингов — около 83%. Поэтому страницу проектируют сначала под смартфон, а уже потом под компьютер.</p>
<ul>
<li><b>Скорость.</b> Страница должна открываться за секунды даже на мобильном интернете: тяжёлые картинки и лишние скрипты съедают заявки.</li>
<li><b>Одна понятная кнопка</b> на первом экране: позвонить, написать в WhatsApp, оставить заявку.</li>
<li><b>Настоящие фото и видео</b> вашей работы вызывают больше доверия, чем стоковые.</li>
<li><b>Домен и доступы — на вас</b>, а не на подрядчика.</li>
<li><b>Аналитика</b> с первого дня, чтобы видеть, откуда приходят люди и где уходят.</li>
</ul>
<h2>Короткий чек-лист перед выбором</h2>
<ol>
<li>Откуда придёт большинство посетителей в ближайшие полгода?</li>
<li>Сколько предложений нужно объяснить?</li>
<li>Нужны ли клиентам доказательства — кейсы, отзывы, команда — до покупки?</li>
<li>Как быстро нужны первые заявки?</li>
<li>Кто будет добавлять новые страницы и тексты потом?</li>
</ol>
<p>Если ответы складываются в «реклама, одно предложение, срочно» — берите лендинг. Если в «поиск, много услуг, доверие» — сайт. Смешанные ответы обычно означают оба формата по очереди: сначала лендинг для быстрых заявок, потом сайт вокруг него.</p>
<p>VERGHÉTHORN проектирует и делает лендинги и сайты компаний — со своей видеосъёмкой и фото, если странице это нужно. Расскажите об идее на <a href="/websites/">странице про сайты</a> или <a href="/start/">начните проект</a>, и мы честно скажем, какой формат вам подходит. Новые работы и закулисье — на нашем <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Фото на обложке: Hal Gatewood, <a href="https://unsplash.com/photos/tZc3vjPCk-Q" rel="nofollow noopener" target="_blank">Unsplash</a>.</small></p>` },
},
{
  slug: 'video-production-brief', date: '2026-12-15', img: '/media/a/video-production-brief.webp', page: 'commercials',
  sources: [
    ['Boords — Creative brief template: fields, budget, approvers, review rounds (updated 9 Nov 2026)', 'https://boords.com/creative-brief-template'],
    ['Celtx — How to write a creative brief for video (updated 29 May 2026)', 'https://blog.celtx.com/how-to-write-a-creative-brief-video/'],
    ['Storyblocks — How to write a video brief, free template (updated 3 Feb 2026)', 'https://www.storyblocks.com/resources/blog/how-to-write-a-video-brief-free-template'],
    ['Marketing Week — How AI is helping SMEs break into TV advertising (IAB data on generative AI in video ads)', 'https://www.marketingweek.com/ai-smes-tv-advertising/'],
  ],
  en: { title: 'How to write a video production brief: a one-page template', desc: 'How to write a video production brief a studio can quote on: goal, audience, one message, formats, budget, timeline and approvals, plus the mistakes that cost re-shoots.',
    body: `<p>Most video projects that go over budget were in trouble before the camera was switched on. The studio guessed what the client meant, the client saw the first cut and realised it was not what they had pictured. A good <b>video production brief</b> prevents this. It is a short document that tells the studio what the video must achieve, for whom, in which formats, for how much and by when.</p>
<p>Here is how to write one in an hour, on one page, so that you get accurate quotes and fewer rounds of changes.</p>
<h2>Why a brief matters more in 2026</h2>
<p>Video is now made in more ways than ever: a classic shoot, animation, a mix with AI, or fully AI-generated scenes. According to IAB data cited by Marketing Week, about 30% of ads and online videos in 2025 were built or enhanced with generative AI, up from 22% a year earlier, with 39% expected in 2026. More options means more room for misunderstanding. If your brief does not say what you expect, two studios can quote for completely different films.</p>
<p>Guides from Boords and Celtx agree on the length: one or two pages. Longer briefs are rarely read in full; shorter ones leave gaps the studio fills with guesses.</p>
<figure><img src="/media/a/video-production-brief-en.svg" width="1200" height="520" alt="Six blocks of a one-page video brief: goal, audience, one message, deliverables, budget and timeline, approvals" loading="lazy" decoding="async"><figcaption>The six blocks that matter most. Everything else is a bonus.</figcaption></figure>
<h2>How to write a video production brief: the six blocks</h2>
<ol>
<li><b>Goal.</b> One business result with a number and a date: "200 bookings from the launch campaign by March", not "raise awareness". Storyblocks suggests measurable targets like views or sign-ups so you can judge the result later.</li>
<li><b>Audience.</b> Who will watch, what they already believe and what stops them from buying. "Families planning a first trip, worried about hidden costs" is far more useful than "25–45, middle income".</li>
<li><b>One message.</b> The single sentence viewers should remember, plus the proof behind it. Celtx advises keeping it to one or two takeaways; every extra message weakens the first.</li>
<li><b>Deliverables.</b> Each asset with its length, aspect ratio and channel: a 30-second 16:9 film for the website, 9:16 cutdowns of 15 and 6 seconds for Reels and Shorts, a still frame for the thumbnail. If you need <a href="/articles/vertical-video-for-business/">vertical video</a>, say so now, not after the shoot.</li>
<li><b>Budget and timeline.</b> A figure or at least a range, and what it should cover: production, editing, music, usage rights. Boords puts it bluntly: a blank budget field is one the agency will guess. Add the launch date and the dates you need to approve the script, storyboard and edit.</li>
<li><b>Approvals.</b> One named person who signs off each stage and the number of review rounds. Boords suggests two rounds per stage (script, storyboard, edit) as a common starting point, with one round on the final cut.</li>
</ol>
<h2>What else helps the studio</h2>
<ul>
<li><b>Tone</b> in three words, and what it must never feel like ("calm, premium, warm; never loud or salesy").</li>
<li><b>References</b>: two or three videos you like and one you don't, with a line on why. Storyblocks calls mood boards "an absolute must".</li>
<li><b>Mandatories</b>: logo and end card, legal lines, claims you can or cannot make, music restrictions.</li>
<li><b>Assets you already have</b>: brand guidelines, product samples, locations, footage.</li>
<li><b>Your position on AI</b>: allowed for backgrounds and effects, allowed for whole scenes, or not at all. This one line changes the method, the timeline and the price.</li>
</ul>
<h2>Common brief mistakes that cost re-shoots</h2>
<ul>
<li><b>Several goals in one video.</b> Sales, hiring and brand story at once usually ends as a film that does none of them well.</li>
<li><b>"We'll know it when we see it."</b> Without references the first draft becomes the brief, and you pay for it twice.</li>
<li><b>Formats added late.</b> A vertical version planned before the shoot is cheap; reframing a finished horizontal film often is not.</li>
<li><b>Too many approvers.</b> Feedback from five people who disagree turns two rounds into six.</li>
<li><b>Treating the brief as a formality.</b> Celtx lists this as a classic mistake: the brief is the shared vision, not paperwork.</li>
</ul>
<h2>The takeaway</h2>
<p>Write one page with six blocks: goal, audience, one message, deliverables, budget and timeline, approvals. Add tone, references, mandatories and your view on AI. Send the same brief to every studio you talk to, and you will be able to compare quotes honestly.</p>
<p>VERGHÉTHORN makes <a href="/commercials/">commercials</a> and brand films, from classic shoots to AI-assisted production. Send your brief, or just the goal and the deadline, on the <a href="/start/">project page</a>, and we will help you turn it into a clear plan. Behind-the-scenes and new work are on our <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Cover photo: Grace Brauteseth, <a href="https://unsplash.com/photos/JkHT9lhBfNw" rel="nofollow noopener">Unsplash</a>.</small></p>` },
  ru: { title: 'Как составить бриф на видео: шаблон на одну страницу', desc: 'Как составить бриф на видео, по которому студия даст точную оценку: цель, аудитория, главная мысль, форматы, бюджет, сроки и согласование. Плюс частые ошибки.',
    body: `<p>Большинство видеопроектов, вышедших за бюджет, пошли не так ещё до съёмки. Студия додумала, что имел в виду заказчик, а заказчик увидел первый монтаж и понял, что представлял совсем другое. Хороший <b>бриф на видео</b> это предотвращает. Это короткий документ: какой результат должен дать ролик, для кого, в каких форматах, за какие деньги и к какому сроку.</p>
<p>Рассказываем, как составить его за час на одной странице, чтобы получить точные оценки от студий и меньше кругов правок.</p>
<h2>Почему бриф в 2026 году важнее, чем раньше</h2>
<p>Сегодня ролик можно снять классически, сделать анимацию, смешать съёмку с ИИ или собрать сцены целиком нейросетью. По данным IAB, которые приводит Marketing Week, в 2025 году около 30% рекламных и онлайн-видео были сделаны или доработаны с генеративным ИИ (годом раньше — 22%), а в 2026-м ожидают 39%. Чем больше способов, тем больше места для недопонимания. Если в брифе не сказано, чего вы ждёте, две студии посчитают вам два совершенно разных фильма.</p>
<p>Гайды Boords и Celtx сходятся в объёме: одна-две страницы. Длинный бриф редко читают целиком, а в коротком остаются дыры, которые студия заполнит догадками.</p>
<figure><img src="/media/a/video-production-brief-ru.svg" width="1200" height="520" alt="Шесть блоков брифа на видео на одной странице: цель, аудитория, одна мысль, форматы, бюджет и сроки, согласование" loading="lazy" decoding="async"><figcaption>Шесть блоков, без которых не обойтись. Остальное — бонус.</figcaption></figure>
<h2>Как составить бриф на видеоролик: шесть блоков</h2>
<ol>
<li><b>Цель.</b> Один бизнес-результат с цифрой и сроком: «200 записей с рекламной кампании до марта», а не «повысить узнаваемость». Storyblocks советует ставить измеримые цели — просмотры, заявки, регистрации, — чтобы потом было с чем сравнить.</li>
<li><b>Аудитория.</b> Кто будет смотреть, во что они уже верят и что мешает им купить. «Семьи, которые впервые планируют поездку и боятся скрытых платежей» полезнее, чем «25–45 лет, средний доход».</li>
<li><b>Одна мысль.</b> Одно предложение, которое зритель должен запомнить, и доказательство к нему. Celtx советует ограничиться одной-двумя мыслями: каждая лишняя ослабляет первую.</li>
<li><b>Форматы.</b> Каждый ролик с длиной, соотношением сторон и площадкой: 30 секунд 16:9 для сайта, нарезки 9:16 по 15 и 6 секунд для Reels и Shorts, кадр для обложки. Нужно <a href="/articles/vertical-video-for-business/">вертикальное видео</a> — скажите сразу, а не после съёмки.</li>
<li><b>Бюджет и сроки.</b> Сумма или хотя бы вилка и что в неё входит: производство, монтаж, музыка, права на использование. В Boords говорят прямо: пустое поле бюджета агентство заполнит наугад. Добавьте дату запуска и даты согласования сценария, раскадровки и монтажа.</li>
<li><b>Согласование.</b> Один человек, который утверждает каждый этап, и число кругов правок. Boords предлагает начинать с двух кругов на этап (сценарий, раскадровка, монтаж) и одного — на финальную версию.</li>
</ol>
<h2>Что ещё поможет студии</h2>
<ul>
<li><b>Тон</b> в трёх словах и чем ролик точно не должен быть («спокойно, дорого, тепло; не крикливо и не „впаривающе“»).</li>
<li><b>Референсы</b>: два-три ролика, которые нравятся, и один, который нет, с пояснением почему. Мудборд в Storyblocks называют обязательным.</li>
<li><b>Обязательные элементы</b>: логотип и финальная плашка, юридические строки, что можно и нельзя обещать, ограничения по музыке.</li>
<li><b>Что у вас уже есть</b>: брендбук, образцы продукта, локации, отснятые материалы.</li>
<li><b>Позиция по ИИ</b>: можно для фонов и эффектов, можно для целых сцен или нельзя совсем. Одна эта строка меняет метод, сроки и цену.</li>
</ul>
<h2>Ошибки в брифе, из-за которых переснимают</h2>
<ul>
<li><b>Несколько целей в одном ролике.</b> Продажи, найм и история бренда сразу обычно дают фильм, который не справляется ни с чем.</li>
<li><b>«Увидим — поймём».</b> Без референсов брифом становится первый черновик, и платите вы за него дважды.</li>
<li><b>Форматы в последний момент.</b> Вертикальная версия, запланированная до съёмки, стоит недорого; перекадрировать готовый горизонтальный ролик часто нельзя без потерь.</li>
<li><b>Слишком много согласующих.</b> Пять человек с разными мнениями превращают два круга правок в шесть.</li>
<li><b>Бриф «для галочки».</b> Celtx называет это классической ошибкой: бриф — общее видение проекта, а не бумажка.</li>
</ul>
<h2>Итог</h2>
<p>Одна страница, шесть блоков: цель, аудитория, одна мысль, форматы, бюджет и сроки, согласование. Плюс тон, референсы, обязательные элементы и позиция по ИИ. Отправьте один и тот же бриф всем студиям, с которыми говорите, — и сможете честно сравнить предложения.</p>
<p>VERGHÉTHORN делает <a href="/commercials/">рекламные ролики</a> и фильмы для брендов: от классической съёмки до производства с ИИ. Пришлите бриф или хотя бы цель и срок на <a href="/start/">странице проекта</a> — поможем превратить это в понятный план. Закулисье и новые работы — на нашем <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Фото на обложке: Grace Brauteseth, <a href="https://unsplash.com/photos/JkHT9lhBfNw" rel="nofollow noopener">Unsplash</a>.</small></p>` },
},
{
  slug: 'crm-for-small-business', date: '2026-12-14', img: '/media/a/crm-small-business.webp', page: 'crm',
  sources: [
    ['Eurostat — E-business integration: CRM use by EU enterprises in 2025 (data extracted May 2026)', 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=E-business_integration'],
    ['Salesforce — State of Sales 2026: sellers spend 40% of their time selling (3 Feb 2026)', 'https://www.salesforce.com/news/stories/state-of-sales-report-announcement-2026/'],
    ['Gartner — AI saves sellers nearly five hours per week (19 May 2026)', 'https://www.gartner.com/en/newsroom/press-releases/2026-05-19-gartner-survey-finds-ai-saves-sellers-nearly-five-hours-per-week-yet-seventy-two-percent-of-sales-organizations-fail-to-reinvest-time-in-high-value-activities'],
    ['Pipedrive — The modern salesperson is becoming a data-entry clerk (4 Aug 2026)', 'https://www.pipedrive.com/en/newsroom/the-modern-salesperson-is-becoming-a-data-entry-clerk'],
  ],
  en: { title: 'CRM for small business: when you need one and how to choose', desc: 'CRM for small business in plain words: the signs you need one, which features matter, ready-made or custom, and how to choose and launch without wasting money.',
    body: `<p>Leads arrive in WhatsApp, Instagram, email and phone calls. Someone writes the price in a notebook, someone forgets to call back, and the owner has no idea how many deals are in progress. A <b>CRM for small business</b> fixes exactly this: one place where every customer, every message and every next step is visible. Here is how to tell if you need one and how to choose without overpaying.</p>
<h2>What a CRM actually is</h2>
<p>CRM stands for customer relationship management. In practice it is a simple shared database: each customer has a card with contacts, history of messages and calls, open deals and tasks. Deals move through stages on a board (new request, quote sent, waiting for payment, done), so you see at a glance where money is stuck. A good CRM also reminds people what to do next and shows basic reports: how many leads came in, from where, and how many turned into sales.</p>
<p>It is not only a tool for large companies. According to Eurostat, in 2025 about 28.5% of EU enterprises used CRM software, and among small firms with 10–49 employees the share was about 24.7%. In other words, most small businesses still run on chats and spreadsheets, which is also why those that switch get an edge.</p>
<h2>Signs your small business needs a CRM</h2>
<ul>
<li>Leads get lost: a client wrote two days ago and nobody answered.</li>
<li>Customer information lives in one person's phone. If they leave or fall ill, the history is gone.</li>
<li>You can't answer simple questions: how many requests came this month, which channel brings buyers, who on the team closes best.</li>
<li>Repeat sales depend on memory. Nobody reminds you to contact a client after a month.</li>
<li>Your team spends hours copying data between chats, tables and invoices.</li>
</ul>
<p>The last point is common. In a Pipedrive survey of 1,000 US sales and marketing professionals (August 2026), 42% said tasks that bring no revenue take at least 40% of their day. Salesforce's State of Sales 2026 found the average seller spends only about 40% of their time actually selling. A CRM will not fix that alone, but it removes much of the manual copying.</p>
<figure><img src="/media/a/crm-small-business-en.svg" width="1200" height="480" alt="Five steps to choose a CRM: map the customer path, list must-have features, shortlist two or three systems, run a one-week trial with the team, launch small and grow" loading="lazy" decoding="async"><figcaption>Five steps to choose a CRM without wasting money.</figcaption></figure>
<h2>Which CRM features really matter</h2>
<p>Most small businesses use a fraction of what a CRM can do. Start with what you will use every day:</p>
<ul>
<li><b>Pipeline</b> with your own stages, not someone else's template.</li>
<li><b>Tasks and reminders</b> so every lead has a next step and a date.</li>
<li><b>Channels</b>: messages from WhatsApp, Instagram, email and your <a href="/websites/">website</a> forms landing in the client card automatically.</li>
<li><b>Mobile access</b> for the owner and the team on the road.</li>
<li><b>Simple reports</b>: leads by source, conversion, revenue by month.</li>
<li><b>Roles and access</b> so a new employee sees only what they need.</li>
</ul>
<p>AI features are now everywhere. Salesforce reports that 87% of sales organizations already use some form of AI, and Gartner found in 2026 that AI saves sellers about 4.8 hours a week. The catch from the same Gartner survey: 72% of sales organizations reinvest little of that time in real selling. AI that writes a reply or summarises a call is useful, but only if the basic process is already clear.</p>
<h2>Ready-made CRM or a custom one</h2>
<p><b>Ready-made cloud CRM</b> (monthly subscription per user) is the right start for most: quick to launch, nothing to maintain. Its limits show when your process is unusual, when you need several languages for staff and clients, or when the subscription for the whole team grows big over the years.</p>
<p><b>Custom CRM</b> makes sense when you have a specific workflow (for example, orders with suppliers abroad, tenders, bookings, a mix of sales and logistics), want everything in your own system without per-seat fees, or need it connected with your site, <a href="/chatbots/">chatbot</a> and accounting. It costs more upfront and needs a reliable developer, so it should be built step by step, starting with the core.</p>
<h2>How to choose a CRM in five steps</h2>
<ol>
<li><b>Map the customer path</b> from first message to payment and repeat sale. One page is enough.</li>
<li><b>List must-haves</b> and nice-to-haves. Be strict.</li>
<li><b>Shortlist two or three systems</b> and test them on your own process, not on the demo data.</li>
<li><b>Run a real trial</b> for a week with the people who will use it every day. If they don't like it, they won't fill it in.</li>
<li><b>Launch small</b>: import contacts, set up the pipeline, connect one channel. Add automation later.</li>
</ol>
<h2>Common mistakes</h2>
<ul>
<li>Buying the biggest system "for growth" and using 10% of it.</li>
<li>Skipping the import of old clients, so the CRM starts empty and nobody trusts it.</li>
<li>No owner inside the company who keeps the data clean.</li>
<li>Connecting everything at once instead of one channel at a time.</li>
</ul>
<h2>The takeaway</h2>
<p>If leads get lost and you can't see your sales in one place, it is time for a CRM. Start with a simple pipeline and one channel, check that the team really uses it, and only then add AI and automation. A CRM works best together with the rest: a site that sends requests straight into it and a <a href="/articles/whatsapp-ai-chatbot/">WhatsApp chatbot</a> that answers first.</p>
<p>VERGHÉTHORN builds CRMs, sites and chatbots as one system, with interfaces in several languages. Tell us how your sales work today on the <a href="/start/">project page</a>, and we will suggest what to start with. Behind-the-scenes and new work are on our <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Cover photo: Gorilla ROI, <a href="https://unsplash.com/photos/XuAZaT0Lh6c" rel="nofollow noopener">Unsplash</a>.</small></p>` },
  ru: { title: 'CRM для малого бизнеса: когда нужна и как выбрать', desc: 'CRM для малого бизнеса простыми словами: признаки, что пора внедрять, какие функции важны, готовая или своя система и как выбрать CRM, не переплатив.',
    body: `<p>Заявки приходят в WhatsApp, Instagram, на почту и по телефону. Кто-то записал цену в блокнот, кто-то забыл перезвонить, а владелец не знает, сколько сделок сейчас в работе. <b>CRM для малого бизнеса</b> решает именно это: одно место, где видно каждого клиента, всю переписку и следующий шаг. Разберёмся, как понять, что она вам нужна, и как выбрать CRM без переплаты.</p>
<h2>Что такое CRM простыми словами</h2>
<p>CRM — это система управления отношениями с клиентами. На деле это общая база: у каждого клиента карточка с контактами, историей сообщений и звонков, сделками и задачами. Сделки двигаются по этапам на доске («новая заявка», «отправили КП», «ждём оплату», «готово»), и сразу видно, где застряли деньги. Хорошая CRM напоминает, что сделать дальше, и показывает простые отчёты: сколько пришло заявок, откуда и сколько из них купили.</p>
<p>Это инструмент не только для крупных компаний. По данным Eurostat, в 2025 году CRM пользовались около 28,5% компаний ЕС, а среди небольших фирм на 10–49 сотрудников — около 24,7%. То есть большинство малого бизнеса до сих пор работает в чатах и таблицах, и те, кто переходит на CRM, получают преимущество.</p>
<h2>Признаки, что вашему бизнесу пора внедрять CRM</h2>
<ul>
<li>Заявки теряются: клиент написал два дня назад, и ему никто не ответил.</li>
<li>Вся база клиентов — в телефоне одного сотрудника. Уволится или заболеет — история пропадёт.</li>
<li>Нельзя быстро ответить на простые вопросы: сколько заявок за месяц, какой канал приводит покупателей, кто в команде продаёт лучше.</li>
<li>Повторные продажи держатся на памяти: никто не напомнит связаться с клиентом через месяц.</li>
<li>Команда часами переносит данные между чатами, таблицами и счетами.</li>
</ul>
<p>Последний пункт встречается чаще всего. В опросе Pipedrive (август 2026 года, 1000 специалистов по продажам и маркетингу в США) 42% сказали, что задачи, не приносящие денег, занимают у них не меньше 40% рабочего дня. А по отчёту Salesforce State of Sales 2026 средний продавец тратит на сами продажи лишь около 40% времени. Одна CRM этого не исправит, но снимет большую часть ручного копирования.</p>
<figure><img src="/media/a/crm-small-business-ru.svg" width="1200" height="480" alt="Пять шагов выбора CRM: описать путь клиента, составить список обязательных функций, выбрать два-три варианта, неделя теста с командой, запуск с малого" loading="lazy" decoding="async"><figcaption>Пять шагов, чтобы выбрать CRM и не выбросить деньги.</figcaption></figure>
<h2>Какие функции CRM действительно нужны</h2>
<p>Малый бизнес обычно использует малую часть возможностей CRM. Начните с того, чем будете пользоваться каждый день:</p>
<ul>
<li><b>Воронка продаж</b> с вашими этапами, а не чужим шаблоном.</li>
<li><b>Задачи и напоминания</b>: у каждой заявки есть следующий шаг и дата.</li>
<li><b>Каналы</b>: сообщения из WhatsApp, Instagram, почты и форм на <a href="/websites/">сайте</a> сами попадают в карточку клиента.</li>
<li><b>Мобильный доступ</b> для владельца и сотрудников в разъездах.</li>
<li><b>Простые отчёты</b>: заявки по источникам, конверсия, выручка по месяцам.</li>
<li><b>Роли и доступы</b>: новый сотрудник видит только то, что ему нужно.</li>
</ul>
<p>Функции ИИ сейчас есть почти везде. По данным Salesforce, 87% отделов продаж уже используют ИИ в том или ином виде, а Gartner в 2026 году подсчитал, что ИИ экономит продавцу около 4,8 часа в неделю. Но там же оговорка: 72% компаний почти не направляют сэкономленное время на настоящие продажи. ИИ, который пишет ответ клиенту или кратко пересказывает звонок, полезен, но только когда базовый процесс уже понятен.</p>
<h2>Готовая CRM или своя</h2>
<p><b>Готовая облачная CRM</b> с ежемесячной оплатой за пользователя — правильный старт для большинства: быстро запускается, обслуживать ничего не нужно. Ограничения появляются, когда процесс необычный, когда нужны несколько языков для сотрудников и клиентов или когда подписка на всю команду за годы становится заметной суммой.</p>
<p><b>Своя CRM</b> оправдана, если у вас особый процесс (заказы у поставщиков за рубежом, тендеры, бронирования, продажи вместе с логистикой), если хотите, чтобы всё было в вашей системе без оплаты за каждое место, или нужно связать её с сайтом, <a href="/chatbots/">чат-ботом</a> и учётом. На старте это дороже и требует надёжного разработчика, поэтому строить её стоит по шагам, начиная с главного.</p>
<h2>Как выбрать CRM за пять шагов</h2>
<ol>
<li><b>Опишите путь клиента</b> от первого сообщения до оплаты и повторной покупки. Хватит одной страницы.</li>
<li><b>Составьте список</b>: что обязательно, а что «было бы неплохо». Будьте строги.</li>
<li><b>Выберите два-три варианта</b> и проверьте их на своём процессе, а не на демо-данных.</li>
<li><b>Проведите настоящий тест</b>: неделю с теми, кто будет работать в системе каждый день. Не понравится им — не будут заполнять.</li>
<li><b>Запускайтесь с малого</b>: перенесите контакты, настройте воронку, подключите один канал. Автоматизацию — потом.</li>
</ol>
<h2>Частые ошибки</h2>
<ul>
<li>Купить самую большую систему «на вырост» и пользоваться 10% функций.</li>
<li>Не перенести старых клиентов: CRM стартует пустой, и ей никто не верит.</li>
<li>Нет ответственного внутри компании, который следит за порядком в данных.</li>
<li>Подключать всё сразу, а не по одному каналу.</li>
</ul>
<h2>Что в итоге</h2>
<p>Если заявки теряются, а продажи не видно в одном месте, пора внедрять CRM. Начните с простой воронки и одного канала, убедитесь, что команда действительно ею пользуется, и только потом добавляйте ИИ и автоматизацию. Лучше всего CRM работает в связке: сайт отправляет заявки прямо в неё, а <a href="/articles/whatsapp-ai-chatbot/">чат-бот в WhatsApp</a> отвечает первым.</p>
<p>VERGHÉTHORN делает CRM, сайты и чат-боты как одну систему, с интерфейсом на нескольких языках. Расскажите, как сейчас устроены ваши продажи, на <a href="/start/">странице проекта</a> — подскажем, с чего начать. Закулисье и новые работы — на нашем <a href="https://www.youtube.com/@verghethorn">YouTube</a>.</p>
<p><small>Фото на обложке: Gorilla ROI, <a href="https://unsplash.com/photos/XuAZaT0Lh6c" rel="nofollow noopener">Unsplash</a>.</small></p>` },
},
{
  slug: 'whatsapp-ai-chatbot', date: '2026-12-13', img: '/media/a/whatsapp-ai-chatbot.webp', page: 'chatbots',
  sources: [
    ['TechCrunch — WhatsApp changes its terms to bar general-purpose chatbots from its platform (18 Oct 2025, updated Jan 2026)', 'https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/'],
    ['respond.io — WhatsApp general-purpose chatbots ban: what is allowed', 'https://respond.io/blog/whatsapp-chatbot-policy-2026'],
    ['TechCrunch — Meta’s AI agent for WhatsApp Business is now available globally (3 Jun 2026)', 'https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/'],
    ['WhatsApp Business blog (Meta) — Introducing Meta Business Agent (3 Jun 2026)', 'https://whatsappbusiness.com/blog/introducing-meta-business-agent-ai/'],
    ['CX Today — Meta launches AI Business Agent for WhatsApp (8 Jul 2026)', 'https://cxtoday.com/meta-whatsapp-ai-business-agent'],
    ['WhatsApp Business Platform pricing (Meta)', 'https://whatsappbusiness.com/products/platform-pricing/'],
  ],
  en: { title: 'AI chatbot for WhatsApp Business: how it works and what is allowed in 2026', desc: 'How an AI chatbot for WhatsApp Business works in 2026: what Meta allows, built-in Business Agent vs a custom bot, message pricing and how to launch one.',
    body: `<p>Your customers already write to you on WhatsApp. An <b>AI chatbot for WhatsApp Business</b> answers them in seconds, at night and on weekends, books appointments and passes hot leads to your team. But in 2026 the rules changed, and not every bot is allowed. Here is how it works in plain words, what Meta permits and how to launch one without surprises.</p>
<figure><img src="/media/a/whatsapp-ai-chatbot-en.svg" width="1200" height="480" alt="Four steps: the customer writes at any time, the bot answers from your prices and FAQ, hands off to a person when it can't help, and the lead is saved in CRM with the full chat" loading="lazy" decoding="async"><figcaption>A good WhatsApp bot answers what it knows and hands the rest to a person.</figcaption></figure>
<h2>What an AI chatbot for WhatsApp actually does</h2>
<p>It is a program connected to your business number. A customer sends a message, the bot reads it, understands the question and replies using <b>your</b> information: prices, opening hours, menu, catalogue, delivery rules. Older bots worked with buttons and fixed scripts. Modern ones understand free text and voice-to-text questions in several languages, which matters if your clients speak Arabic, English and Russian.</p>
<p>Typical jobs:</p>
<ul>
<li>answering frequent questions (price, address, “are you open now?”);</li>
<li>booking a table, a visit or a call;</li>
<li>recommending a product from the catalogue and taking an order;</li>
<li>qualifying a lead: budget, dates, what exactly is needed;</li>
<li>handing the conversation to a manager when the question is complex.</li>
</ul>
<h2>What Meta allows in 2026, and what it banned</h2>
<p>Since <b>15 January 2026</b> WhatsApp’s business terms prohibit general-purpose AI assistants on the Business Platform, TechCrunch reported. That is why ChatGPT, Perplexity and Microsoft’s bots left WhatsApp. The ban targets services where the AI itself is the product.</p>
<p>Business bots are fine. Meta’s own example is a travel company’s customer-service bot, and the stated purpose of the API is to help businesses “provide customer support and send relevant updates”. Practical rule: your bot should talk about your business (support, bookings, orders, sales, FAQ) and be able to hand over to a human. A bot that chats about anything in the world is the wrong idea.</p>
<h2>Two ways to get a WhatsApp AI chatbot</h2>
<p><b>1. Meta Business Agent (built in).</b> In June 2026 Meta made its AI agent available worldwide. According to Meta, it answers business-specific questions, recommends products from your catalogue, books appointments, qualifies leads and lets you decide when a person steps in. Getting started is free; Meta says access will later move to paid subscription tiers. Meta also claims more than a million businesses already use the agent on WhatsApp and Messenger. Good for a small shop with a simple catalogue.</p>
<p><b>2. A custom bot on the WhatsApp Business Platform (API).</b> This is the route when the bot must connect to your systems: <a href="/crm/">CRM</a>, booking calendar, stock, payments or Google Sheets, follow your exact scripts and tone, and send managers a summary of each lead. It takes more setup, but you control the logic, the data and the reports.</p>
<h2>How much the messages cost</h2>
<p>On the Business Platform, Meta charges per delivered message, and the price depends on the country and the message type: marketing, utility, authentication or service. Key points from Meta’s pricing page:</p>
<ul>
<li>a customer’s message opens a <b>24-hour customer service window</b>; each new message resets it;</li>
<li><b>service replies</b> inside that window are free, and so are utility messages sent in response to the customer;</li>
<li>outside the window you can only write with approved <b>templates</b> (reminders, order updates, offers), which are paid;</li>
<li>a chat that starts from a Click-to-WhatsApp ad or a Facebook Page button opens a free <b>72-hour</b> window.</li>
</ul>
<p>So a bot that answers incoming questions quickly costs little in messages. Mass mailings are where the bill grows.</p>
<h2>How to launch a WhatsApp chatbot: a checklist</h2>
<ol>
<li><b>Pick 3–5 tasks</b> the bot must solve. Don’t try to automate everything on day one.</li>
<li><b>Collect the knowledge:</b> prices, FAQ, policies, catalogue. The bot is only as good as this base.</li>
<li><b>Write the handoff rule:</b> when the bot passes the chat to a person, and who answers, and when.</li>
<li><b>Get consent</b> before sending templates and mailings, and keep messages useful.</li>
<li><b>Connect a CRM or a sheet</b> so no lead is lost, and look at missed questions every week to teach the bot.</li>
<li><b>Test on real people</b> in all your languages before going live.</li>
</ol>
<p>Meta’s own numbers show where this is heading: according to CX Today, weekly business-AI conversations on WhatsApp and Messenger reached 10 million in early 2026, up from one million at the start of the year.</p>
<h2>How VERGHÉTHORN helps</h2>
<p>We build <a href="/chatbots/">chatbots for WhatsApp and Telegram</a> and <a href="/ai-agents/">AI agents</a> that know your business, speak your clients’ languages, hand off to a manager on time and write every lead into your CRM. We also show the work behind the scenes on <a href="https://www.youtube.com/@verghethorn">YouTube</a>. Tell us about your business on the <a href="/start/">project page</a>, and we will suggest the simplest bot that pays off.</p>
<p><small>Cover photo: Trương Tuyết Ly, <a href="https://unsplash.com/photos/sdMA8qpSdgQ" rel="nofollow noopener">Unsplash</a>.</small></p>` },
  ru: { title: 'Чат-бот для WhatsApp с ИИ: как работает и что разрешено в 2026 году', desc: 'Чат-бот для WhatsApp Business с ИИ в 2026 году: что разрешает Meta, встроенный Business Agent или свой бот, сколько стоят сообщения и как запустить.',
    body: `<p>Клиенты уже пишут вам в WhatsApp. <b>Чат-бот для WhatsApp</b> с искусственным интеллектом отвечает им за секунды, ночью и в выходные, записывает на приём и передаёт горячие заявки менеджеру. Но в 2026 году правила поменялись, и подходит не любой бот. Разбираем простыми словами, как это работает, что разрешает Meta и как запустить бота без сюрпризов.</p>
<figure><img src="/media/a/whatsapp-ai-chatbot-ru.svg" width="1200" height="480" alt="Четыре шага: клиент пишет в любое время, бот отвечает по вашим ценам и FAQ, передаёт менеджеру, если не может помочь, заявка сохраняется в CRM вместе с перепиской" loading="lazy" decoding="async"><figcaption>Хороший бот отвечает на то, что знает, а остальное передаёт человеку.</figcaption></figure>
<h2>Что умеет чат-бот для WhatsApp с ИИ</h2>
<p>Это программа, подключённая к вашему бизнес-номеру. Клиент пишет, бот понимает вопрос и отвечает по <b>вашим</b> данным: цены, часы работы, меню, каталог, условия доставки. Старые боты работали на кнопках и жёстких сценариях. Современные понимают обычный текст на нескольких языках, а это важно, если ваши клиенты пишут по-русски, по-английски и по-арабски.</p>
<p>Типичные задачи:</p>
<ul>
<li>ответы на частые вопросы («сколько стоит», «где вы», «работаете сейчас?»);</li>
<li>запись на приём, бронь столика или звонка;</li>
<li>подбор товара из каталога и приём заказа;</li>
<li>квалификация заявки: бюджет, сроки, что именно нужно;</li>
<li>передача диалога менеджеру, если вопрос сложный.</li>
</ul>
<h2>Что Meta разрешает в 2026 году, а что запретила</h2>
<p>С <b>15 января 2026 года</b> условия WhatsApp для бизнеса запрещают на платформе универсальных ИИ-ассистентов, писал TechCrunch. Поэтому из WhatsApp ушли боты ChatGPT, Perplexity и Microsoft. Запрет касается сервисов, где сам ИИ и есть продукт.</p>
<p>Боты компаний под запрет не попали. В Meta приводят пример бота поддержки туристической компании, а цель API называют прямо: помогать бизнесу поддерживать клиентов и присылать им полезные уведомления. Практическое правило: ваш бот говорит о вашем бизнесе (поддержка, запись, заказы, продажи, FAQ) и умеет передать диалог человеку. Бот «поболтать обо всём на свете» — плохая идея.</p>
<h2>Два пути: встроенный агент Meta или свой бот</h2>
<p><b>1. Meta Business Agent (встроенный).</b> В июне 2026 года Meta открыла своего ИИ-агента для бизнеса по всему миру. По словам компании, он отвечает на вопросы о бизнесе, советует товары из каталога, записывает на приём, квалифицирует заявки, а момент передачи человеку настраиваете вы. Начать можно бесплатно, позже доступ перейдёт в платные подписки. Meta утверждает, что агентом уже пользуются больше миллиона компаний в WhatsApp и Messenger. Подходит небольшому магазину с простым каталогом.</p>
<p><b>2. Свой бот на WhatsApp Business Platform (API).</b> Этот путь нужен, когда бот должен работать с вашими системами: <a href="/crm/">CRM</a>, календарём записи, складом, оплатой или Google-таблицей, говорить вашим тоном по вашим сценариям и присылать менеджеру сводку по каждой заявке. Настройка сложнее, зато логика, данные и отчёты под вашим контролем.</p>
<h2>Сколько стоят сообщения</h2>
<p>На Business Platform Meta берёт плату за каждое доставленное сообщение, цена зависит от страны и типа сообщения: маркетинговое, сервисное (utility), аутентификация или ответ в поддержке. Главное со страницы цен Meta:</p>
<ul>
<li>сообщение клиента открывает <b>24-часовое окно поддержки</b>, каждое новое сообщение его продлевает;</li>
<li><b>ответы поддержки</b> в этом окне бесплатны, как и сервисные сообщения в ответ клиенту;</li>
<li>вне окна писать можно только по одобренным <b>шаблонам</b> (напоминания, статус заказа, предложения), они платные;</li>
<li>диалог из рекламы Click-to-WhatsApp или кнопки на странице Facebook открывает бесплатное окно на <b>72 часа</b>.</li>
</ul>
<p>Получается, что бот, который быстро отвечает на входящие, почти ничего не стоит в сообщениях. Счёт растёт на массовых рассылках.</p>
<h2>Как запустить чат-бота в WhatsApp: чек-лист</h2>
<ol>
<li><b>Выберите 3–5 задач</b> для бота. Не пытайтесь автоматизировать всё в первый же день.</li>
<li><b>Соберите базу знаний:</b> цены, FAQ, правила, каталог. Бот отвечает ровно настолько хорошо, насколько хороша эта база.</li>
<li><b>Пропишите передачу человеку:</b> когда бот отдаёт диалог, кто отвечает и в какие часы.</li>
<li><b>Получайте согласие</b> клиентов на шаблоны и рассылки, пишите только по делу.</li>
<li><b>Подключите CRM или таблицу</b>, чтобы не терять заявки, и раз в неделю смотрите вопросы, на которые бот не ответил.</li>
<li><b>Проверьте на живых людях</b> на всех ваших языках до запуска.</li>
</ol>
<p>Куда всё движется, видно по цифрам самой Meta: по данным CX Today, число еженедельных диалогов с ИИ-агентами бизнеса в WhatsApp и Messenger выросло в начале 2026 года с одного до 10 миллионов.</p>
<h2>Чем поможет VERGHÉTHORN</h2>
<p>Мы делаем <a href="/chatbots/">чат-ботов для WhatsApp и Telegram</a> и <a href="/ai-agents/">ИИ-агентов</a>, которые знают ваш бизнес, говорят на языках ваших клиентов, вовремя зовут менеджера и записывают каждую заявку в CRM. Как мы работаем, показываем на <a href="https://www.youtube.com/@verghethorn">YouTube</a>. Расскажите о своём бизнесе на <a href="/start/">странице проекта</a>, и мы предложим самого простого бота, который окупится.</p>
<p><small>Фото на обложке: Trương Tuyết Ly, <a href="https://unsplash.com/photos/sdMA8qpSdgQ" rel="nofollow noopener">Unsplash</a>.</small></p>` },
},
{
  slug: 'order-business-website', date: '2026-12-12', img: '/media/a/order-business-website.webp', page: 'websites',
  sources: [
    ['The Turn Group — Did you start a new small business and need a website? (6 May 2026)', 'https://www.theturngroup.com/blog/did-you-start-a-new-small-business-and-need-a-website'],
    ['Fit Small Business — How to make a small business website (July 2026)', 'https://fitsmallbusiness.com/small-business-website/'],
    ['B12 — How long does it take to build a website? (2019)', 'https://www.b12.io/resource-center/website-design/how-long-does-it-take-to-build-a-website.html'],
    ['web.dev (Google) — Web Vitals', 'https://web.dev/articles/vitals'],
    ['Google Search Central — Mobile-first indexing best practices (updated 10 Dec 2025)', 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing'],
  ],
  en: { title: 'How to order a business website: steps, timeline and what to prepare', desc: 'How to order a business website without delays: the steps from brief to launch, a realistic timeline, what to prepare in advance and what to check before you pay.',
    body: `<p>If you want to order a business website, the hardest part is rarely the code. Projects slow down because the goal is vague, the texts are not ready or nobody knows who owns the domain. Here is the whole path in plain words: the steps, a realistic timeline and a short list of what to prepare before you talk to a studio.</p>
<figure><img src="/media/a/order-business-website-en.svg" width="1200" height="480" alt="Timeline of a small business website in five steps: brief in week 1, content in weeks 1–3, design in weeks 2–4, build in weeks 4–8, testing and launch in weeks 8–10" loading="lazy" decoding="async"><figcaption>Five steps from brief to launch. Content starts on day one, not after design.</figcaption></figure>
<h2>Start with one sentence: what should the site do?</h2>
<p>Before pages and colours, write down the single action you want a visitor to take: call, book, send a request, buy, or come to your shop. The Turn Group, a US web studio, puts this first in its 2026 guide, and it is good advice. That one sentence decides which pages you need and what goes on the first screen.</p>
<p>Then decide what kind of site it is. A <b>landing page</b> sells one offer on one page. A <b>company website</b> has several pages: services, about, cases, contacts. An <b>online store or catalogue</b> needs products, filters and payments. Not sure? A studio can help you choose in the first call.</p>
<h2>How to order a business website: the five steps</h2>
<ol>
<li><b>Brief and scope.</b> Goal, audience, list of pages, languages, examples you like, budget and deadline. The result is a written scope and a contract.</li>
<li><b>Content.</b> Texts, photos, logo, prices, contacts. This runs in parallel with design, not after it.</li>
<li><b>Design.</b> Layouts of the key pages, drawn for phones first and then for desktop.</li>
<li><b>Build.</b> The working site: forms, basic SEO, analytics, speed.</li>
<li><b>Testing and launch.</b> Every form and button checked on real phones, the sitemap submitted to Google, and the site goes live.</li>
</ol>
<h2>How long does a business website take?</h2>
<p>Honest answer: it depends on scope and on how fast content arrives. Some reference points from 2026 sources:</p>
<ul>
<li>Fit Small Business estimates <b>1–4 weeks</b> for a freelancer-built site and <b>a month or more</b> for a custom or agency build.</li>
<li>The Turn Group calls <b>6–10 weeks</b> normal for a properly built small business site, and warns that “a live site in a week” without a defined scope is usually a template swap.</li>
<li>Older data from B12 (2019) adds that content creation is one of the main things that slows a launch down.</li>
</ul>
<p>A simple landing page can be faster than any of these. A store with hundreds of products will be slower.</p>
<h2>What to prepare before you contact a studio</h2>
<ul>
<li><b>A domain in your own name.</b> Register it yourself or make sure it is registered to you. The Turn Group is blunt: do not let a developer register your domain in their name.</li>
<li><b>Logo and brand colours</b>, even simple ones.</li>
<li><b>Texts:</b> what you do, for whom, prices or “from” prices, answers to common questions, contacts and opening hours.</li>
<li><b>Photos and video</b> of your real work, team or premises. Stock photos work, but your own build more trust.</li>
<li><b>Three to five sites you like</b>, and one sentence on why.</li>
<li><b>Legal basics:</b> a privacy policy, and terms or a returns policy if you sell online.</li>
<li><b>Access list:</b> domain registrar, email, Google Business Profile, social accounts.</li>
</ul>
<h2>What to check before you pay</h2>
<p>Google indexes the mobile version of your site. Its documentation says plainly that it uses the mobile version for indexing and ranking, and recommends responsive design. So ask to see every page on a phone, not only on a big screen.</p>
<p>Speed matters too. Google’s Core Web Vitals call a page “good” when the main content loads within <b>2.5 seconds</b> (LCP), it reacts to taps within <b>200 milliseconds</b> (INP) and the layout barely jumps (CLS of <b>0.1</b> or less). Ask the studio how they meet these numbers.</p>
<p>Finally, make sure the contract says who owns the code, the design and the domain, what happens after launch (fixes, hosting, updates) and how you will edit texts yourself.</p>
<h2>How VERGHÉTHORN helps</h2>
<p>We build <a href="/websites/">landing pages and company websites</a> that bring requests: brief, texts, design, build and launch in one team, in several languages if you need them. If you also need a promo clip for the first screen, we make <a href="/commercials/">commercials</a> too. Tell us about your business on the <a href="/start/">start page</a> and we will reply with a plan.</p>
<p><small>Cover photo: Compagnons, <a href="https://unsplash.com/photos/4UGmm3WRUoQ" rel="nofollow noopener">Unsplash</a>.</small></p>` },
  ru: { title: 'Как заказать сайт для бизнеса: этапы, сроки и что подготовить', desc: 'Как заказать сайт для бизнеса без затяжек: этапы от брифа до запуска, реальные сроки, что подготовить заранее и что проверить перед оплатой.',
    body: `<p>Когда хотят заказать сайт для бизнеса, сложнее всего обычно не код. Проект затягивается, потому что цель размыта, тексты не готовы или никто не помнит, на кого оформлен домен. Разбираем весь путь простыми словами: этапы, реальные сроки и короткий список того, что подготовить до разговора со студией.</p>
<figure><img src="/media/a/order-business-website-ru.svg" width="1200" height="480" alt="Этапы создания сайта для бизнеса: бриф на первой неделе, контент на 1–3 неделях, дизайн на 2–4, разработка на 4–8, тест и запуск на 8–10 неделях" loading="lazy" decoding="async"><figcaption>Пять этапов от брифа до запуска. Контент начинают собирать в первый же день, а не после дизайна.</figcaption></figure>
<h2>Начните с одной фразы: что должен делать сайт?</h2>
<p>До страниц и цветов запишите одно действие, которого вы ждёте от посетителя: позвонить, записаться, оставить заявку, купить или прийти в магазин. Американская веб-студия The Turn Group ставит это первым пунктом в своём руководстве 2026 года, и это правильно. Эта фраза определяет, какие страницы нужны и что будет на первом экране.</p>
<p>Дальше решите, какой сайт нужен. <b>Лендинг</b> продаёт одно предложение на одной странице. <b>Сайт компании</b> — несколько страниц: услуги, о нас, кейсы, контакты. <b>Интернет-магазин или каталог</b> — товары, фильтры, оплата. Не уверены? Студия поможет выбрать на первом созвоне.</p>
<h2>Как заказать сайт для бизнеса: пять этапов</h2>
<ol>
<li><b>Бриф и объём работ.</b> Цель, аудитория, список страниц, языки, примеры, которые нравятся, бюджет и срок. На выходе — письменное ТЗ и договор.</li>
<li><b>Контент.</b> Тексты, фото, логотип, цены, контакты. Собирается параллельно с дизайном, а не после него.</li>
<li><b>Дизайн.</b> Макеты главных страниц: сначала для телефона, потом для компьютера.</li>
<li><b>Разработка.</b> Рабочий сайт: формы заявок, базовое SEO, аналитика, скорость.</li>
<li><b>Тест и запуск.</b> Каждую форму и кнопку проверяют на настоящих телефонах, карту сайта отправляют в Google и Яндекс, сайт открывают.</li>
</ol>
<h2>Сколько делается сайт для бизнеса</h2>
<p>Честно: зависит от объёма и от того, как быстро приходит контент. Ориентиры из источников 2026 года:</p>
<ul>
<li>Fit Small Business оценивает сайт у фрилансера в <b>1–4 недели</b>, а индивидуальный сайт в агентстве — в <b>месяц и больше</b>.</li>
<li>The Turn Group называет нормой <b>6–10 недель</b> для хорошо сделанного сайта малого бизнеса и предупреждает: «сайт за неделю» без понятного ТЗ — это обычно просто чужой шаблон.</li>
<li>Более старые данные B12 (2019) добавляют: подготовка контента — одна из главных причин, почему запуск откладывается.</li>
</ul>
<p>Простой лендинг можно сделать быстрее. Магазин на сотни товаров займёт больше времени.</p>
<h2>Что подготовить до обращения в студию</h2>
<ul>
<li><b>Домен на ваше имя.</b> Зарегистрируйте сами или убедитесь, что владелец — вы. The Turn Group прямо советует не давать разработчику регистрировать домен на себя.</li>
<li><b>Логотип и фирменные цвета</b>, пусть даже простые.</li>
<li><b>Тексты:</b> чем вы занимаетесь, для кого, цены или «цены от», ответы на частые вопросы, контакты и часы работы.</li>
<li><b>Фото и видео</b> вашей работы, команды, помещения. Стоковые фото подойдут, но свои вызывают больше доверия.</li>
<li><b>3–5 сайтов, которые нравятся</b>, и одна фраза, чем именно.</li>
<li><b>Юридический минимум:</b> политика конфиденциальности, а для продаж онлайн — условия и правила возврата.</li>
<li><b>Доступы:</b> регистратор домена, почта, карточка компании в Google и Яндекс Бизнесе, соцсети.</li>
</ul>
<h2>Что проверить перед оплатой</h2>
<p>Google индексирует мобильную версию сайта: в его документации прямо сказано, что для индексации и ранжирования используется версия для смартфонов, и рекомендуется адаптивный дизайн. Поэтому просите показать каждую страницу на телефоне, а не только на большом экране.</p>
<p>Важна и скорость. По метрикам Google Core Web Vitals страница считается «хорошей», если главный контент загружается за <b>2,5 секунды</b> (LCP), реакция на нажатие — до <b>200 миллисекунд</b> (INP), а вёрстка почти не прыгает (CLS не больше <b>0,1</b>). Спросите студию, как они этого добиваются.</p>
<p>И наконец, в договоре должно быть написано, кому принадлежат код, дизайн и домен, что происходит после запуска (правки, хостинг, обновления) и как вы сами будете менять тексты.</p>
<h2>Чем поможет VERGHÉTHORN</h2>
<p>Мы делаем <a href="/websites/">лендинги и сайты компаний</a>, которые приносят заявки: бриф, тексты, дизайн, разработка и запуск в одной команде, при необходимости на нескольких языках. Если для первого экрана нужен ролик, снимем и <a href="/commercials/">рекламное видео</a>. Расскажите о своём бизнесе на <a href="/start/">странице заявки</a>, и мы ответим с планом.</p>
<p><small>Фото на обложке: Compagnons, <a href="https://unsplash.com/photos/4UGmm3WRUoQ" rel="nofollow noopener">Unsplash</a>.</small></p>` },
},
{
  slug: 'vertical-video-for-business', date: '2026-12-11', img: '/media/a/vertical-video-for-business.webp', page: 'commercials',
  sources: [
    ['Creator Handbook — Despite a 48% impressions drop, TikTok still beats every rival (Metricool “State of Social Media 2027”, 10 Dec 2026)', 'https://creatorhandbook.net/despite-a-48-impressions-drop-tiktok-still-beats-every-rival'],
    ['Metricool — Instagram updates and news 2026', 'https://metricool.com/instagram-news/'],
    ['GainApp — Social media updates, December 2026', 'https://blog.gainapp.com/social-media-updates/'],
    ['Forbes — Instagram tests longer videos as Netflix expands short-form clips (15 Nov 2026)', 'https://www.forbes.com/sites/maureenkerr/2026/11/15/instagram-and-netflix-converge-on-video-discovery-from-opposite-ends/'],
  ],
  en: { title: 'Vertical video for business: Reels, Shorts and TikTok that actually sell in 2026', desc: 'Vertical video for business in 2026: what changed on Reels, YouTube Shorts and TikTok, which formats bring views, and how to plan short videos that sell.',
    body: `<p>Vertical video for business is no longer an experiment. Reels, YouTube Shorts and TikTok are where most people first meet a brand, and the rules keep shifting. Here is what changed at the end of 2026, in plain words, and how to plan short videos that bring customers rather than just views.</p>
<figure><img src="/media/a/vertical-video-formats-en.svg" width="1200" height="640" alt="Three video formats compared: vertical 9:16 for Reels, Shorts and TikTok, square 1:1 for the feed, horizontal 16:9 for YouTube and websites" loading="lazy" decoding="async"><figcaption>One shoot, three formats: plan vertical first and crop the rest.</figcaption></figure>
<h2>What the latest numbers say</h2>
<p>Metricool’s “State of Social Media 2027” study, reported on 10 December 2026, looked at more than 317 million posts. A few findings matter for any brand:</p>
<ul>
<li><b>TikTok still reaches furthest.</b> Impressions fell 48% year on year, yet an average TikTok post still gets more than 24,600 impressions, against about 8,830 on YouTube and 7,362 on Instagram.</li>
<li><b>Brands crowd in.</b> Companies published 37% more TikTok content in 2026, so the bar for quality is rising.</li>
<li><b>Reels are catching up.</b> TikTok videos now get about 25% more views than Reels; a year earlier it was more than double.</li>
<li><b>Short is not always best.</b> On YouTube, long videos drew 32% more views than Shorts, while Shorts earned 17% more interactions.</li>
</ul>
<p>The takeaway: short vertical video opens the door, but it works best as part of a system with longer films, a website and a way to contact you.</p>
<h2>What changed on the platforms</h2>
<p>Instagram keeps pushing video. It is testing opening the app straight into Reels, and in December added Amazon product tags to Reels, up to 30 products per video. Its free Edits app exports 4K without a watermark. Instagram also warns that AI content without a label can be removed from recommendations, so be open about what is generated.</p>
<p>YouTube now counts a view from the first frame (since 24 August 2026), which makes view numbers grow faster. TikTok’s Symphony tools now make AI ad clips of up to 30 seconds. More tools, more content, so a clear idea matters more than ever.</p>
<h2>How long should a business video be?</h2>
<p>Instagram’s own guidance for Reels is anywhere from 3 seconds to 3 minutes. In practice, think in jobs, not seconds:</p>
<ul>
<li><b>7–15 seconds</b> — one idea, one product, one feeling. Good for ads and launches.</li>
<li><b>20–45 seconds</b> — a short story: problem, solution, result.</li>
<li><b>60–90 seconds</b> — how it works, behind the scenes, a client case.</li>
</ul>
<p>Whatever the length, the first two or three seconds decide whether people stay. Start with the most interesting frame, not with a logo.</p>
<h2>Five vertical formats that sell</h2>
<ol>
<li><b>Product in action</b> — the product solving a real problem, shot close and clean.</li>
<li><b>Before and after</b> — a space, a service, a result.</li>
<li><b>Behind the scenes</b> — how you make it; people trust what they can see.</li>
<li><b>Answer a question</b> — one common customer question per video.</li>
<li><b>Mini film</b> — a cinematic 20–30 second story that makes the brand memorable. See our guide to <a href="/articles/cinematic-advertising/">cinematic advertising</a>.</li>
</ol>
<h2>Plan it as one shoot</h2>
<p>The cheapest way to get a month of content is to plan it in one production day. Write 8–12 short scripts, shoot vertical first, keep the important action in the centre of the frame, and crop square and horizontal versions for your feed, website and YouTube. Add captions: many people watch without sound. Then post regularly and look at what holds attention, not only at views.</p>
<h2>How VERGHÉTHORN helps</h2>
<p>We plan and produce vertical video for brands — from one launch clip to a monthly series — with classic shooting, AI and post-production in one team. See <a href="/commercials/">commercials</a> or how <a href="/articles/brand-commercial-production/">a brand commercial is made</a>.</p>` },
  ru: { title: 'Вертикальное видео для бизнеса: Reels, Shorts и TikTok, которые продают в 2026', desc: 'Вертикальное видео для бизнеса в 2026: что изменилось в Reels, YouTube Shorts и TikTok, какие форматы дают просмотры и как снимать короткие ролики, которые продают.',
    body: `<p>Вертикальное видео для бизнеса давно не эксперимент. Reels, YouTube Shorts и TikTok — это место, где люди впервые видят бренд, а правила там всё время меняются. Разбираем простыми словами, что изменилось в конце 2026 года и как снимать короткие ролики, которые приводят клиентов, а не только просмотры.</p>
<figure><img src="/media/a/vertical-video-formats-ru.svg" width="1200" height="640" alt="Сравнение трёх форматов видео: вертикаль 9:16 для Reels, Shorts и TikTok, квадрат 1:1 для ленты, горизонталь 16:9 для YouTube и сайта" loading="lazy" decoding="async"><figcaption>Одна съёмка — три формата: снимайте вертикаль, остальное кадрируйте.</figcaption></figure>
<h2>Что говорят свежие цифры</h2>
<p>Исследование Metricool «State of Social Media 2027» (опубликовано 10 декабря 2026) охватило больше 317 млн публикаций. Для бизнеса важны несколько выводов:</p>
<ul>
<li><b>TikTok по-прежнему даёт самый большой охват.</b> Показы упали на 48% за год, но средний пост в TikTok всё равно набирает больше 24 600 показов — против примерно 8 830 в YouTube и 7 362 в Instagram.</li>
<li><b>Брендов становится больше.</b> Компании выпустили в TikTok на 37% больше контента, поэтому планка качества растёт.</li>
<li><b>Reels догоняют.</b> Видео в TikTok сейчас получают примерно на 25% больше просмотров, чем Reels, а год назад — больше чем вдвое.</li>
<li><b>Коротко — не всегда лучше.</b> В YouTube длинные видео набрали на 32% больше просмотров, чем Shorts, зато Shorts получили на 17% больше реакций.</li>
</ul>
<p>Вывод: короткое вертикальное видео открывает дверь, но лучше всего работает вместе с длинными роликами, сайтом и понятным способом связаться с вами.</p>
<h2>Что изменилось на площадках</h2>
<p>Instagram делает ставку на видео. Он тестирует запуск приложения сразу с Reels, а в декабре добавил в Reels метки товаров Amazon — до 30 товаров в одном ролике. Бесплатное приложение Edits сохраняет видео в 4K без водяного знака. Ещё Instagram предупреждает: ИИ-контент без пометки могут убрать из рекомендаций, поэтому честно отмечайте сгенерированное.</p>
<p>YouTube с 24 августа 2026 года засчитывает просмотр с первого кадра — цифры растут быстрее. TikTok в инструментах Symphony теперь делает рекламные ИИ-ролики до 30 секунд. Инструментов и контента всё больше, поэтому ясная идея важнее, чем когда-либо.</p>
<h2>Какой длины делать рилс для бизнеса</h2>
<p>Сам Instagram для Reels называет диапазон от 3 секунд до 3 минут. На практике лучше думать задачами, а не секундами:</p>
<ul>
<li><b>7–15 секунд</b> — одна мысль, один товар, одно чувство. Для рекламы и запусков.</li>
<li><b>20–45 секунд</b> — короткая история: проблема, решение, результат.</li>
<li><b>60–90 секунд</b> — как это работает, закулисье, кейс клиента.</li>
</ul>
<p>Какой бы ни была длина, первые 2–3 секунды решают, досмотрят ли ролик. Начинайте с самого интересного кадра, а не с логотипа.</p>
<h2>Пять вертикальных форматов, которые продают</h2>
<ol>
<li><b>Товар в деле</b> — продукт решает реальную задачу, крупно и чисто.</li>
<li><b>До и после</b> — помещение, услуга, результат.</li>
<li><b>Закулисье</b> — как вы это делаете: люди доверяют тому, что видят.</li>
<li><b>Ответ на вопрос</b> — один частый вопрос клиента в одном ролике.</li>
<li><b>Мини-фильм</b> — кинематографичная история на 20–30 секунд, после которой бренд запоминается. Подробнее — в статье о <a href="/articles/cinematic-advertising/">кинематографичной рекламе</a>.</li>
</ol>
<h2>Снимайте контент на месяц за один день</h2>
<p>Самый выгодный способ получить контент на месяц — спланировать его на один съёмочный день. Напишите 8–12 коротких сценариев, снимайте сначала вертикаль, держите главное действие в центре кадра, а квадрат и горизонталь для ленты, сайта и YouTube вырезайте из того же материала. Добавляйте субтитры: многие смотрят без звука. Потом публикуйте регулярно и смотрите, что удерживает внимание, а не только на просмотры.</p>
<h2>Чем поможет VERGHÉTHORN</h2>
<p>Мы планируем и производим вертикальное видео для брендов — от одного ролика к запуску до ежемесячной серии: съёмка, ИИ и постпродакшн в одной команде. Смотрите <a href="/commercials/">рекламные ролики</a> или как <a href="/articles/brand-commercial-production/">создаётся рекламный ролик для бренда</a>.</p>` },
},
{
  slug: 'christmas-ads-2026', date: '2026-11-09', img: '/media/a/christmas-ads-2026.webp', page: 'commercials',
  sources: [
    ['John Lewis Partnership — Don’t give up on giving: John Lewis unveils its 2026 Christmas advert', 'https://www.johnlewispartnership.co.uk/media-centre/latest-news/2026/23969'],
    ['OnePulse — Supermarket Christmas Ad Tracker 2026', 'https://www.onepulse.com/christmas-ad-tracker-2026/'],
    ['Retail Gazette — Shoppers want lower prices, so why are retailers betting big on Christmas storytelling?', 'https://www.retailgazette.co.uk/blog/2026/11/christmas-campaigns-2026-shoppers-want-lower-prices-so-why-are-retailers-betting-big-on-festive-storytelling/'],
    ['Creative Boom — Christmas adverts 2026: the best festive ads so far', 'https://www.creativeboom.com/news/christmas-adverts-of-2026/'],
    ['BritBrief — Morrisons Christmas advert 2026: Goldilocks twist', 'https://britbrief.co.uk/entertainment/television/morrisons-christmas-ad-2026-goldilocks-twist-hailed.html'],
    ['BritBrief — Christmas ads: M and S named viewers’ winner as Morrisons joins', 'https://britbrief.co.uk/business/retail/christmas-ads-ms-crowned-viewers-winner-as-morrisons-joins.html'],
  ],
  en: { title: 'Christmas ads 2026: what this year’s holiday commercials teach brands', desc: 'Christmas ads 2026 from John Lewis, M&S, Tesco, Sainsbury’s and Aldi: what audiences rated highest, which craft choices worked and what brands can learn.',
    body: `<p>The Christmas ads of 2026 have arrived in a single rush. Between 1 and 9 November, almost every major UK retailer released its festive film, and audience panels rated them within hours. Together they form the clearest yearly snapshot of what holiday advertising looks like right now — and what any brand planning a seasonal commercial can learn from it.</p>
<h2>The season in one week</h2>
<p>Tesco and Sainsbury’s opened on 1 November. John Lewis followed on 3 November with its 20th Christmas advert, a three-minute film called <b>Gloria and Pickles</b>, made by Saatchi &amp; Saatchi and directed by Lucy Forbes. Dame Kristin Scott Thomas plays a grandmother who stops putting cash in envelopes after her childhood toy dog, voiced by Paul Whitehouse, comes to life. Sam Fender recorded a new cover of “You Can’t Always Get What You Want” for it.</p>
<p>Aldi launched on 5 November, M&amp;S on 6 November with <b>The Home of Christmas</b> (agency Mother, director Shannon Murphy) starring James Norton as an undercover Santa, and Morrisons on 8 November with a 90-second Goldilocks story that debuts on TV on 9 November.</p>
<h2>What audiences rated highest</h2>
<p>OnePulse asks 500 UK adults to score each supermarket ad within hours of release, from 1 (“a total turkey”) to 5 (“an absolute cracker”). At the time of writing the ranking is:</p>
<ul>
<li><b>M&amp;S</b> — 4.0, with 74% saying they liked or loved it and 58% saying it made them more likely to shop there;</li>
<li><b>Aldi</b> — 3.9, with support for bringing back Kevin the Carrot rising from 63% before launch to 73% after viewing;</li>
<li><b>Sainsbury’s</b> — 3.8, voted the most festive;</li>
<li><b>Morrisons</b> — 3.7, the funniest, with 45% saying it made them laugh;</li>
<li><b>Tesco</b> — 3.6, the most emotional, with 28% saying they welled up;</li>
<li><b>Lidl</b> — 3.5 and <b>Asda</b> — 3.3.</li>
</ul>
<p>The spread is narrow. Every film was watchable; the winners were the ones that gave people one clear feeling — warmth, laughter or a lump in the throat — and tied it to the brand.</p>
<h2>Craft choices that stood out</h2>
<p>Creative Boom’s round-up shows how varied the production methods are this year. Barbour went to Aardman for stop-motion with Wallace and Gromit. Prada blended hand-drawn animation by John Pomeroy with live action. Sainsbury’s brought back the BFG in a two-minute film with a VFX-built giant world by Electric Theatre Collective. Morrisons cast its Three Bears as animatronic figures, each with its own personality. Retail Gazette notes that Very’s new advert is AI-assisted.</p>
<p>The lesson is not that one technique wins. It is that the method follows the idea: a tactile, handmade look signals care; a fantasy world needs VFX or AI; a comedy needs timing and faces. The audience judges the story, not the toolset.</p>
<h2>Story versus price</h2>
<p>There is a tension in the numbers. According to OnePulse data cited by Retail Gazette, 57% of shoppers would rather retailers spent less on Christmas advertising and cut prices, and 61% say a Christmas ad has never changed where they do their main festive food shop. Asda leaned into that with a direct value message — and scored lowest on likeability, though its own shoppers rated it more warmly than others did.</p>
<p>Yet the top-rated films also had the strongest effect on intent. M&amp;S had both the highest score and the lowest share of viewers asking for price cuts instead (39%). John Lewis shows the other side: 36% said its advert made them more likely to shop there, but 48% named the dog as the standout element and only 12% mentioned the gifting message unprompted. A memorable film and a memorable reason to buy are not the same thing.</p>
<h2>Built for every screen</h2>
<p>None of these campaigns is a single TV spot. John Lewis launched first on social, YouTube, Instagram and its website, then on ITV and Channel 4, and runs across video on demand, connected TV, Meta, TikTok, Reddit, Pinterest and Snapchat. Asda’s campaign is four 30-second spots plus a social edit. Sports Direct and Nike paired a 60-second hero film with five 10-second films. Morrisons posted to Instagram three days before its TV debut and planned highlight clips for Instagram and TikTok.</p>
<h2>What brands can take from Christmas 2026</h2>
<ul>
<li><b>Choose one emotion.</b> The best-rated ads were clearly funny, festive or moving — not all three at once.</li>
<li><b>Recurring characters build value.</b> Kevin the Carrot and the BFG show that audiences ask for characters to return.</li>
<li><b>Connect the story to a reason to buy.</b> Charm alone does not move people to the shop.</li>
<li><b>Let the idea choose the craft</b> — live action, stop-motion, VFX or AI.</li>
<li><b>Plan the cut-downs from day one:</b> hero film, 30-second spots, vertical 9:16 and 6–10 second clips.</li>
</ul>
<p>You do not need a supermarket budget to apply this. A smaller brand can build a seasonal film around one character and one feeling, then cut it for every platform. We wrote about the full process in <a href="/articles/brand-commercial-production/">how a brand commercial is made</a>.</p>
<p>VERGHÉTHORN creates <a href="/commercials/">cinematic brand commercials</a> with AI — from the seasonal idea to every format your campaign needs.</p>` },
  ru: { title: 'Рождественская реклама 2026: чему учат брендов праздничные ролики года', desc: 'Рождественская реклама 2026 от John Lewis, M&S, Tesco, Sainsbury’s и Aldi: какие ролики зрители оценили выше всего и что взять брендам для новогодней рекламы.',
    body: `<p>Рождественская реклама 2026 года вышла почти одновременно. С 1 по 9 ноября крупнейшие британские ритейлеры показали свои праздничные ролики, а зрительские панели оценили их уже в первые часы. Британский рождественский сезон — главный ежегодный срез того, как бренды делают праздничную рекламу. И хороший ориентир для всех, кто готовит новогоднюю рекламу для бренда.</p>
<h2>Сезон за одну неделю</h2>
<p>Первыми 1 ноября вышли Tesco и Sainsbury’s. 3 ноября John Lewis показал свой 20-й рождественский ролик — трёхминутный фильм <b>Gloria and Pickles</b> от агентства Saatchi &amp; Saatchi, режиссёр — Люси Форбс. Кристин Скотт Томас играет бабушку, которая перестаёт дарить внукам деньги в конвертах, когда оживает её детская игрушечная собака (её озвучил Пол Уайтхаус). Сэм Фендер записал для ролика новый кавер на «You Can’t Always Get What You Want».</p>
<p>5 ноября вышел ролик Aldi, 6 ноября — <b>The Home of Christmas</b> от M&amp;S (агентство Mother, режиссёр Шеннон Мерфи) с Джеймсом Нортоном в роли Санты под прикрытием, 8 ноября — 90-секундная история Morrisons по мотивам «Златовласки и трёх медведей», телепремьера которой назначена на 9 ноября.</p>
<h2>Что зрители оценили выше всего</h2>
<p>Сервис OnePulse опрашивает 500 взрослых британцев о каждом ролике супермаркетов в первые часы после выхода — по шкале от 1 до 5. На момент публикации рейтинг такой:</p>
<ul>
<li><b>M&amp;S</b> — 4,0: 74% ролик понравился, 58% сказали, что теперь скорее пойдут за покупками именно туда;</li>
<li><b>Aldi</b> — 3,9: желающих снова видеть персонажа Kevin the Carrot стало 73% после просмотра против 63% до него;</li>
<li><b>Sainsbury’s</b> — 3,8, самый праздничный по ощущениям;</li>
<li><b>Morrisons</b> — 3,7, самый смешной: 45% зрителей рассмеялись;</li>
<li><b>Tesco</b> — 3,6, самый трогательный: 28% признались, что прослезились;</li>
<li><b>Lidl</b> — 3,5 и <b>Asda</b> — 3,3.</li>
</ul>
<p>Разрыв небольшой. Плохих роликов почти нет; выигрывают те, что дают зрителю одно ясное чувство — тепло, смех или слёзы — и связывают его с брендом.</p>
<h2>Как это снято</h2>
<p>Обзор Creative Boom показывает, насколько разными стали методы производства. Barbour заказал у студии Aardman кукольную анимацию с Уоллесом и Громитом. Prada соединила рисованную вручную анимацию Джона Помероя с живой съёмкой. Sainsbury’s вернул Большого доброго великана в двухминутном фильме, где мир великанов создан с помощью VFX студией Electric Theatre Collective. У Morrisons три медведя — аниматронные фигуры с собственными характерами. Retail Gazette отмечает, что новый ролик ритейлера Very сделан с участием AI.</p>
<p>Вывод не в том, что побеждает одна технология. Метод следует за идеей: ручная фактура говорит о заботе, сказочный мир требует VFX или AI, комедии нужны тайминг и лица. Зритель оценивает историю, а не инструменты.</p>
<h2>История или цена</h2>
<p>В цифрах есть противоречие. По данным OnePulse, которые приводит Retail Gazette, 57% покупателей предпочли бы, чтобы ритейлеры тратили меньше на рождественскую рекламу и снижали цены, а 61% говорят, что такая реклама ни разу не меняла их выбор магазина для праздничных покупок. Asda сделала ставку на прямое сообщение о цене — и получила самую низкую оценку, хотя её собственные покупатели отнеслись к ролику теплее остальных.</p>
<p>При этом лучшие по оценкам ролики сильнее всего влияют и на намерение купить. У M&amp;S — и самый высокий балл, и самая малая доля зрителей, которые просят вместо рекламы снизить цены (39%). John Lewis показывает обратную сторону: 36% стали охотнее думать о покупках там, но 48% главным в ролике назвали собаку, и лишь 12% сами вспомнили идею о подарках. Запоминающийся фильм и запоминающаяся причина купить — не одно и то же.</p>
<h2>Ролик для каждого экрана</h2>
<p>Ни одна из этих кампаний не ограничивается телевизионным роликом. John Lewis сначала запустился в соцсетях, на YouTube, в Instagram и на сайте, потом на ITV и Channel 4, а дальше — в видео по запросу, на Smart TV, в Meta, TikTok, Reddit, Pinterest и Snapchat. У Asda — четыре 30-секундных ролика плюс версия для соцсетей. Sports Direct и Nike выпустили 60-секундный основной фильм и пять 10-секундных. Morrisons опубликовал ролик в Instagram за три дня до телепремьеры и запланировал короткие фрагменты для Instagram и TikTok.</p>
<h2>Что взять брендам для новогодней рекламы</h2>
<ul>
<li><b>Одна эмоция.</b> Лучшие ролики были явно смешными, праздничными или трогательными — а не всем сразу.</li>
<li><b>Постоянные персонажи работают.</b> Kevin the Carrot и Большой добрый великан показывают, что зрители ждут их возвращения.</li>
<li><b>Свяжите историю с причиной купить.</b> Одного обаяния мало, чтобы человек пришёл в магазин.</li>
<li><b>Пусть идея выбирает технику</b> — живая съёмка, кукольная анимация, VFX или AI.</li>
<li><b>Планируйте версии с самого начала:</b> основной фильм, 30-секундные ролики, вертикальные 9:16 и клипы на 6–10 секунд.</li>
</ul>
<p>Для этого не нужен бюджет супермаркета. Небольшой бренд может построить праздничный фильм вокруг одного персонажа и одного чувства и адаптировать его под все площадки. О процессе целиком мы писали в статье <a href="/articles/brand-commercial-production/">как создаётся рекламный ролик для бренда</a>.</p>
<p>VERGHÉTHORN создаёт <a href="/commercials/">кинематографичную рекламу для брендов</a> с помощью AI — от праздничной идеи до всех форматов кампании.</p>` },
},
{
  slug: 'brand-commercial-production', date: '2026-11-08', img: '/media/a/brand-commercial-production.webp', page: 'commercials',
  en: { title: 'How a brand commercial is made: from brief to final cut', desc: 'A clear guide to commercial production for brands: brief, concept, storyboard, production, edit, sound and colour — classic and AI-powered.',
    body: `<p>A brand commercial looks simple on screen: thirty seconds, a few shots, a logo at the end. Behind it is a production process that decides whether people remember the brand or scroll past. Here is how a commercial is made, step by step — and what changes when the footage is created with AI.</p>
<h2>1. The brief</h2>
<p>Everything starts with a short, honest brief: what the brand sells, who the audience is, what the commercial must achieve and where it will run — TV, YouTube, Instagram Reels, TikTok or a website. One clear goal is better than five. “Make people want to try our coffee at home” is a brief; “show everything about our company” is not.</p>
<h2>2. Concept and script</h2>
<p>The concept is the idea that carries the commercial: a situation, a feeling or a small story. The script turns it into scenes, lines and timing. Good commercials usually have one idea, one emotion and one clear moment for the product.</p>
<h2>3. Storyboard and style frames</h2>
<p>A storyboard shows each shot in order. Style frames show the look: light, colour, camera, mood. This is where the client sees the commercial before it exists — and where changes are cheap.</p>
<h2>4. Production</h2>
<p>In classic commercial production this is the shoot: locations, crew, cast, equipment, permits and the weather. With AI video production, the footage is generated instead: every shot is created, reviewed and regenerated until it matches the storyboard. The director’s job does not disappear — it moves from managing a set to directing every frame.</p>
<h2>5. Edit, sound and colour</h2>
<p>The edit gives the commercial its rhythm. Then come voice-over, music, sound design and colour grading. Sound is half of the impression: the same picture feels cheap or premium depending on what you hear.</p>
<h2>6. Versions for every screen</h2>
<p>A modern campaign needs several cuts: horizontal 16:9 for TV and YouTube, vertical 9:16 for Reels and TikTok, square 1:1 for feeds, plus short 6–15 second versions. Planning them from the start saves time later.</p>
<h2>Classic shoot or AI?</h2>
<p>A classic shoot is right when you need real people performing or a specific real location. AI production is strong when you need worlds that are hard to film — space, history, extreme landscapes, impossible camera moves — or when the product must look perfect without a studio day. Many projects combine both.</p>
<p>At VERGHÉTHORN we produce brand commercials and cinematic advertising with AI and direct them like cinema — from the first idea to every format.</p>` },
  ru: { title: 'Как создаётся рекламный ролик для бренда: от брифа до финального монтажа', desc: 'Понятный разбор производства рекламы для брендов: бриф, концепция, раскадровка, производство, монтаж, звук и цвет — классическая съёмка и AI.',
    body: `<p>На экране рекламный ролик выглядит просто: тридцать секунд, несколько кадров, логотип в конце. За ним стоит процесс производства, от которого зависит, запомнят бренд или пролистают. Разбираем по шагам, как создаётся реклама для бренда — и что меняется, когда изображение создаётся с помощью AI.</p>
<h2>1. Бриф</h2>
<p>Всё начинается с короткого и честного брифа: что продаёт бренд, кто аудитория, какую задачу должен решить ролик и где он будет показан — ТВ, YouTube, Reels, TikTok или сайт. Одна ясная цель лучше пяти. «Сделать так, чтобы захотелось попробовать наш кофе дома» — это бриф. «Показать всё о нашей компании» — нет.</p>
<h2>2. Концепция и сценарий</h2>
<p>Концепция — это идея, на которой держится ролик: ситуация, чувство или маленькая история. Сценарий превращает её в сцены, реплики и хронометраж. У хорошей рекламы обычно одна идея, одна эмоция и один ясный момент для продукта.</p>
<h2>3. Раскадровка и кадры стиля</h2>
<p>Раскадровка показывает каждый кадр по порядку. Кадры стиля показывают облик: свет, цвет, камеру, настроение. На этом этапе заказчик видит ролик до того, как он создан, — и правки здесь обходятся дешевле всего.</p>
<h2>4. Производство</h2>
<p>В классическом видеопродакшне это съёмка: локации, группа, актёры, техника, разрешения и погода. В AI-производстве изображение генерируется: каждый кадр создаётся, проверяется и пересоздаётся, пока не совпадёт с раскадровкой. Работа режиссёра не исчезает — она переходит от управления площадкой к режиссуре каждого кадра.</p>
<h2>5. Монтаж, звук и цвет</h2>
<p>Монтаж задаёт ритм. Затем — дикторский текст, музыка, звуковой дизайн и цветокоррекция. Звук — половина впечатления: одна и та же картинка выглядит дёшево или дорого в зависимости от того, что вы слышите.</p>
<h2>6. Версии для каждого экрана</h2>
<p>Современной кампании нужно несколько версий: горизонтальная 16:9 для ТВ и YouTube, вертикальная 9:16 для Reels и TikTok, квадратная 1:1 для ленты, плюс короткие версии на 6–15 секунд. Если планировать их с самого начала, это экономит время.</p>
<h2>Классическая съёмка или AI?</h2>
<p>Классическая съёмка нужна, когда в кадре должны играть реальные люди или нужна конкретная реальная локация. AI-производство сильно там, где нужны миры, которые сложно снять, — космос, история, экстремальные пейзажи, невозможные движения камеры, — или когда продукт должен выглядеть идеально без студийного дня. Многие проекты сочетают оба подхода.</p>
<p>В VERGHÉTHORN мы производим рекламу для брендов и кинематографичные ролики с AI и режиссируем их как кино — от первой идеи до всех форматов.</p>` },
},
{
  slug: 'cinematic-advertising', date: '2026-11-08', img: '/media/a/cinematic-advertising.webp', page: 'commercials',
  en: { title: 'Cinematic advertising: why the best ads feel like films', desc: 'What makes a commercial cinematic — story, light, sound, pacing and restraint — and how brands use cinematic advertising to be remembered.',
    body: `<p>Most advertising is forgotten within seconds. The commercials people remember often have something in common: they feel like a scene from a film. That is cinematic advertising — and it is less about budget than about decisions.</p>
<h2>A story, not a list</h2>
<p>A cinematic commercial tells one small story instead of listing product features. A grandfather teaching his grandson to make coffee says more about a coffee brand than ten seconds of text on screen. The product appears where it belongs in the story.</p>
<h2>Light and colour with intention</h2>
<p>Cinema uses light to guide the eye and set the mood: golden hour for warmth, cool blue for calm, hard contrast for tension. A consistent colour grade makes every shot feel like part of one world — and can carry the brand’s own palette.</p>
<h2>The camera has a point of view</h2>
<p>Slow push-ins, wide establishing shots, close-ups on hands and details — the camera tells the viewer what matters. Fewer, better shots usually feel more premium than fast cuts of everything.</p>
<h2>Sound does half the work</h2>
<p>Quiet sound design — fabric, footsteps, a cup on a table — makes an image feel real. Music sets the emotional arc. Silence, used well, is one of the most powerful tools in advertising.</p>
<h2>Restraint</h2>
<p>Premium brands rarely say everything. They leave space: a pause, an empty frame, a single line. Restraint signals confidence.</p>
<h2>Cinematic, at any budget</h2>
<p>Cinematic advertising used to require large crews and long shoots. With AI production, locations, light and camera moves are designed rather than found, so smaller brands can reach a film-like look too. What still matters most is direction: a clear idea, taste and care in every frame.</p>
<p>VERGHÉTHORN creates cinematic commercials and brand films for companies that want to be remembered.</p>` },
  ru: { title: 'Кинематографичная реклама: почему лучшие ролики похожи на кино', desc: 'Что делает рекламу кинематографичной — история, свет, звук, ритм и сдержанность — и как бренды используют кинорекламу, чтобы их запоминали.',
    body: `<p>Большую часть рекламы забывают через несколько секунд. У роликов, которые помнят, часто есть общее: они ощущаются как сцена из фильма. Это и есть кинематографичная реклама — и дело в ней не столько в бюджете, сколько в решениях.</p>
<h2>История, а не список</h2>
<p>Кинематографичный ролик рассказывает одну маленькую историю вместо перечисления характеристик. Дедушка, который учит внука варить кофе, говорит о кофейном бренде больше, чем десять секунд текста на экране. Продукт появляется там, где ему место в истории.</p>
<h2>Свет и цвет с намерением</h2>
<p>Кино использует свет, чтобы вести взгляд и задавать настроение: золотой час — тепло, холодный синий — спокойствие, жёсткий контраст — напряжение. Единая цветокоррекция делает каждый кадр частью одного мира и может нести палитру бренда.</p>
<h2>У камеры есть точка зрения</h2>
<p>Медленные наезды, широкие общие планы, крупные планы рук и деталей — камера показывает зрителю, что важно. Меньше кадров, но лучше, обычно выглядит дороже, чем быстрая нарезка всего подряд.</p>
<h2>Звук делает половину работы</h2>
<p>Тихий звуковой дизайн — ткань, шаги, чашка на столе — делает изображение настоящим. Музыка задаёт эмоциональную дугу. Тишина, использованная к месту, — один из самых сильных инструментов рекламы.</p>
<h2>Сдержанность</h2>
<p>Премиальные бренды редко говорят всё. Они оставляют пространство: паузу, пустой кадр, одну фразу. Сдержанность — это знак уверенности.</p>
<h2>Кинематографично — при любом бюджете</h2>
<p>Раньше кинематографичная реклама требовала большой группы и долгих съёмок. С AI-производством локации, свет и движения камеры проектируются, а не ищутся, поэтому кинематографичный облик доступен и небольшим брендам. Главным по-прежнему остаётся режиссура: ясная идея, вкус и внимание к каждому кадру.</p>
<p>VERGHÉTHORN создаёт кинематографичную рекламу и имиджевые фильмы для брендов, которые хотят, чтобы их запомнили.</p>` },
},
{
  slug: 'ai-video-production', date: '2026-11-08', img: '/media/a/ai-video-production.webp', page: 'films',
  en: { title: 'AI video production for brands: what it is and how it works', desc: 'AI video production explained for brands: how AI-generated commercials and films are made, what a director still does, and what to prepare.',
    body: `<p>“AI video” often sounds like pressing a button and getting a commercial. Real AI video production for brands is closer to filmmaking than to magic: a director, a script and many decisions — with AI generating the footage instead of a camera.</p>
<h2>What AI does — and what it does not</h2>
<p>AI models can generate shots from descriptions and reference images: landscapes, interiors, products, camera moves, light. They do not decide what the story is, which shot is right, how scenes connect or what the brand should feel like. That is direction, and it is still human work.</p>
<h2>The process</h2>
<ul><li><b>Idea and script</b> — the same as in any film or commercial.</li><li><b>Look development</b> — style frames, characters and locations are designed and kept consistent across shots.</li><li><b>Generation</b> — each shot is generated, reviewed and regenerated until it serves the scene.</li><li><b>Post-production</b> — edit, voice, music, sound design and colour grading turn shots into a film.</li></ul>
<h2>Where AI production is strongest</h2>
<p>Worlds that are expensive or impossible to film: space, deep history, remote nature, fantasy. Perfect product shots without a studio day. Many versions of the same commercial for different markets and formats.</p>
<h2>Where to be careful</h2>
<p>Real people, real locations and exact brand assets need care: references, approvals and, where needed, real footage combined with generated shots. A responsible studio is open about what is generated and respects rights and likeness.</p>
<h2>What a brand should prepare</h2>
<p>A short brief, the audience, where the video will run, brand guidelines (logo, colours, fonts) and any product photos or 3D files. One sentence of the idea is enough to start; the rest is shaped together.</p>
<p>VERGHÉTHORN is an AI video production studio: films and commercials, created with AI and directed like cinema.</p>` },
  ru: { title: 'AI-видеопродакшн для брендов: что это и как это работает', desc: 'Что такое AI-видеопродакшн для брендов: как создаются AI-реклама и фильмы, что делает режиссёр и что подготовить заказчику.',
    body: `<p>«AI-видео» часто звучит как нажатие кнопки, после которого появляется реклама. Настоящий AI-видеопродакшн для брендов ближе к кинопроизводству, чем к магии: режиссёр, сценарий и множество решений — только изображение создаёт AI, а не камера.</p>
<h2>Что делает AI — и чего не делает</h2>
<p>AI-модели генерируют кадры по описаниям и референсам: пейзажи, интерьеры, продукты, движения камеры, свет. Но они не решают, о чём история, какой кадр верный, как связаны сцены и каким должен ощущаться бренд. Это режиссура, и это по-прежнему работа человека.</p>
<h2>Процесс</h2>
<ul><li><b>Идея и сценарий</b> — как в любом фильме или рекламе.</li><li><b>Разработка облика</b> — кадры стиля, персонажи и локации проектируются и остаются едиными от кадра к кадру.</li><li><b>Генерация</b> — каждый кадр создаётся, проверяется и пересоздаётся, пока не начнёт работать на сцену.</li><li><b>Постпродакшн</b> — монтаж, голос, музыка, звук и цветокоррекция превращают кадры в фильм.</li></ul>
<h2>Где AI-производство сильнее всего</h2>
<p>Миры, которые дорого или невозможно снять: космос, далёкая история, труднодоступная природа, фантастика. Идеальные кадры продукта без студийного дня. Много версий одного ролика для разных рынков и форматов.</p>
<h2>Где нужна осторожность</h2>
<p>Реальные люди, реальные места и точные элементы бренда требуют внимания: референсы, согласования и, где нужно, сочетание настоящей съёмки с генерацией. Ответственная студия открыто говорит, что создано AI, и уважает права и образ людей.</p>
<h2>Что подготовить бренду</h2>
<p>Короткий бриф, аудиторию, площадки показа, брендбук (логотип, цвета, шрифты) и фото продукта или 3D-файлы, если они есть. Чтобы начать, достаточно одной фразы с идеей — остальное сформулируем вместе.</p>
<p>VERGHÉTHORN — студия AI-видеопродакшна: фильмы и реклама, созданные с AI и снятые как кино.</p>` },
},
{
  slug: 'product-video-3d', date: '2026-11-08', img: '/media/a/product-video-3d.webp', page: 'design',
  en: { title: 'Product video and 3D visualisation: show a product before it exists', desc: 'How product videos, 3D renders and launch films help brands present a new product — for pre-orders, investors, marketplaces and social media.',
    body: `<p>A new product often needs to be shown before it can be photographed: for pre-orders, investors, a marketplace listing or a launch campaign. Product video and 3D visualisation make that possible.</p>
<h2>3D model and renders</h2>
<p>A 3D model is a digital version of the product. From it come photoreal renders: the product from every angle, in every colour and material, on any background. Renders are ideal for websites, catalogues and presentations — and they can be updated when the design changes.</p>
<h2>Product video</h2>
<p>A product video shows how the product moves, opens, pours or shines. Macro shots, slow motion and perfect light make details feel tangible. Short loops work well on product pages; 15–30 second cuts work in social ads.</p>
<h2>Launch film</h2>
<p>A launch film puts the product into a story: who uses it, where and why. It is the bridge between design and advertising — the first time the world sees the product as part of life.</p>
<h2>Why design and video belong together</h2>
<p>When the same team designs a product and creates its video, the visual language stays consistent: materials, colours and details are shown the way they were intended. It also saves time — the 3D model created for design becomes the base for the video.</p>
<h2>What to prepare</h2>
<p>Sketches or photos of a prototype, dimensions, materials and colours, and the places where the video will be used. Even an idea on paper is enough to begin.</p>
<p>VERGHÉTHORN designs products and creates product videos and launch films — from the first sketch to the camera.</p>` },
  ru: { title: 'Видео о продукте и 3D-визуализация: как показать продукт до его выпуска', desc: 'Как видео о продукте, 3D-рендеры и фильмы к запуску помогают показать новый продукт — для предзаказов, инвесторов, маркетплейсов и соцсетей.',
    body: `<p>Новый продукт часто нужно показать раньше, чем его можно сфотографировать: для предзаказа, инвесторов, карточки на маркетплейсе или кампании к запуску. Видео о продукте и 3D-визуализация делают это возможным.</p>
<h2>3D-модель и рендеры</h2>
<p>3D-модель — это цифровая копия продукта. Из неё получаются фотореалистичные рендеры: продукт со всех сторон, в любом цвете и материале, на любом фоне. Рендеры идеальны для сайта, каталога и презентаций, и их легко обновить, если дизайн изменится.</p>
<h2>Видео о продукте</h2>
<p>Видео о продукте показывает, как он двигается, открывается, наливается или блестит. Макросъёмка, замедление и идеальный свет делают детали осязаемыми. Короткие зацикленные видео хорошо работают в карточках товара, версии на 15–30 секунд — в рекламе в соцсетях.</p>
<h2>Фильм к запуску</h2>
<p>Фильм к запуску помещает продукт в историю: кто им пользуется, где и зачем. Это мост между дизайном и рекламой — первый раз, когда мир видит продукт как часть жизни.</p>
<h2>Почему дизайн и видео лучше делать вместе</h2>
<p>Когда одна команда проектирует продукт и создаёт его видео, визуальный язык остаётся единым: материалы, цвета и детали показаны так, как задумывались. Это экономит и время — 3D-модель из дизайна становится основой для видео.</p>
<h2>Что подготовить</h2>
<p>Эскизы или фото прототипа, размеры, материалы и цвета, а также площадки, где будет использоваться видео. Чтобы начать, достаточно даже идеи на бумаге.</p>
<p>VERGHÉTHORN проектирует продукты и создаёт видео о продукте и фильмы к запуску — от первого эскиза до камеры.</p>` },
},
{
  slug: 'ai-agent-for-business', date: '2026-11-08', img: '/media/a/ai-agent-for-business.webp', page: 'agents',
  en: { title: 'AI agents for business: a website assistant that talks like a person', desc: 'What an AI agent for business is, how it differs from a chatbot, where it works — website, voice, messengers — and how to set clear rules.',
    body: `<p>Clients ask questions at any hour: what you offer, how to start, whether you can help. An AI agent answers them immediately — in chat, by voice or on video — and hands over to you when a person is needed.</p>
<h2>AI agent vs. chatbot</h2>
<p>A classic chatbot follows a menu of buttons and fixed answers. An AI agent understands free questions, keeps the context of the conversation and replies naturally. It can switch to the client’s language and speak with a real-sounding voice.</p>
<h2>Where an AI agent works</h2>
<ul><li><b>Website</b> — a chat or voice assistant on your pages.</li><li><b>Messengers</b> — depending on the project and the platform.</li><li><b>Phone</b> — a voice agent that answers calls.</li></ul>
<h2>Clear rules matter most</h2>
<p>A good agent knows what it may say and what it must not. For example: it never discusses prices and sends those questions to your email; it does not promise deadlines; it invites the client to contact a person when the question is complex. These rules protect your brand.</p>
<h2>Character and voice</h2>
<p>An agent is part of your brand experience, so its manner matters: calm or energetic, formal or friendly. A designed character — a look, a voice, a name — turns a support tool into something people remember.</p>
<h2>How to start</h2>
<p>Write down what clients ask most often, what the agent should always say, and what it should never say. That is enough for a first version; real conversations then show what to improve.</p>
<p>VERGHÉTHORN builds AI agents for brands — you can talk to ours on the home page.</p>` },
  ru: { title: 'AI-агент для бизнеса: ассистент на сайте, который говорит как человек', desc: 'Что такое AI-агент для бизнеса, чем он отличается от чат-бота, где работает — сайт, голос, мессенджеры — и как задать понятные правила.',
    body: `<p>Клиенты задают вопросы в любое время: что вы предлагаете, как начать, сможете ли помочь. AI-агент отвечает сразу — в чате, голосом или по видео — и передаёт разговор вам, когда нужен человек.</p>
<h2>AI-агент и чат-бот</h2>
<p>Классический чат-бот работает по меню кнопок и готовым ответам. AI-агент понимает свободные вопросы, помнит контекст разговора и отвечает естественно. Он может перейти на язык клиента и говорить голосом, похожим на живой.</p>
<h2>Где работает AI-агент</h2>
<ul><li><b>Сайт</b> — чат или голосовой ассистент на ваших страницах.</li><li><b>Мессенджеры</b> — в зависимости от проекта и платформы.</li><li><b>Телефон</b> — голосовой агент, который отвечает на звонки.</li></ul>
<h2>Главное — понятные правила</h2>
<p>Хороший агент знает, что ему можно говорить, а что нельзя. Например: никогда не обсуждает цены и направляет такие вопросы на вашу почту; не обещает сроки; предлагает связаться с человеком, если вопрос сложный. Эти правила защищают ваш бренд.</p>
<h2>Характер и голос</h2>
<p>Агент — часть впечатления от бренда, поэтому важна его манера: спокойная или энергичная, официальная или дружелюбная. Продуманный персонаж — облик, голос, имя — превращает инструмент поддержки в то, что запоминают.</p>
<h2>С чего начать</h2>
<p>Запишите, о чём клиенты спрашивают чаще всего, что агент должен говорить всегда и чего не должен говорить никогда. Этого достаточно для первой версии, а реальные разговоры покажут, что улучшить.</p>
<p>VERGHÉTHORN создаёт AI-агентов для брендов — с нашим можно поговорить на главной странице.</p>` },
},
{
  slug: 'fashion-beauty-campaigns', date: '2026-11-08', img: '/media/a/fashion-beauty-campaigns.webp', page: 'commercials',
  en: { title: 'Fashion and beauty campaigns: films, lookbooks and social content with AI', desc: 'How fashion and beauty brands create campaign films, lookbooks and social content — mood, colour, texture and formats — with classic shoots and AI.',
    body: `<p>Fashion and beauty live on images. A season, a collection or a new fragrance needs a campaign film, stills for a lookbook and a stream of content for social media — all in one recognisable mood.</p>
<h2>Start with the mood, not the product</h2>
<p>Strong fashion campaigns sell a world first: a place, a light, a feeling. The collection or the product then belongs to that world. A mood board and style frames fix this world before production begins.</p>
<h2>Texture and colour</h2>
<p>Fabric, skin, liquid, glass — texture is everything in fashion and beauty. Macro shots, slow motion and careful colour grading make materials feel tangible. A consistent palette ties the film, the lookbook and social posts together.</p>
<h2>The formats a campaign needs</h2>
<ul><li>A campaign film — 30 to 90 seconds.</li><li>Short vertical cuts for Reels and TikTok.</li><li>Stills for the lookbook, website and marketplaces.</li><li>Loops for product pages and screens in stores.</li></ul>
<h2>Where AI helps</h2>
<p>AI production is useful for worlds and atmospheres that are hard to shoot — surreal sets, impossible locations, abstract visuals of colour and liquid — and for producing many versions quickly. Campaigns built around real people and real garments usually combine a classic shoot with generated environments, with clear consent and rights for everyone shown.</p>
<h2>Consistency is the luxury</h2>
<p>What makes a campaign feel premium is not one spectacular shot but consistency: the same light, rhythm and restraint across every format.</p>
<p>VERGHÉTHORN creates campaign films and visual content for brands — directed like cinema.</p>` },
  ru: { title: 'Реклама для fashion и beauty брендов: фильмы, лукбуки и контент с AI', desc: 'Как fashion- и beauty-бренды создают имиджевые фильмы, лукбуки и контент для соцсетей — настроение, цвет, фактура и форматы — со съёмкой и AI.',
    body: `<p>Fashion и beauty живут изображениями. Сезону, коллекции или новому аромату нужен имиджевый фильм, кадры для лукбука и поток контента для соцсетей — всё в одном узнаваемом настроении.</p>
<h2>Начинайте с настроения, а не с продукта</h2>
<p>Сильные fashion-кампании сначала продают мир: место, свет, ощущение. Коллекция или продукт становятся частью этого мира. Мудборд и кадры стиля фиксируют его ещё до начала производства.</p>
<h2>Фактура и цвет</h2>
<p>Ткань, кожа, жидкость, стекло — в fashion и beauty фактура решает всё. Макросъёмка, замедление и аккуратная цветокоррекция делают материалы осязаемыми. Единая палитра связывает фильм, лукбук и публикации в соцсетях.</p>
<h2>Какие форматы нужны кампании</h2>
<ul><li>Имиджевый фильм — от 30 до 90 секунд.</li><li>Короткие вертикальные версии для Reels и TikTok.</li><li>Кадры для лукбука, сайта и маркетплейсов.</li><li>Зацикленные видео для карточек товара и экранов в магазинах.</li></ul>
<h2>Где помогает AI</h2>
<p>AI-производство полезно для миров и атмосфер, которые сложно снять, — сюрреалистичных декораций, невозможных локаций, абстрактных образов из цвета и жидкости — и для быстрого создания множества версий. Кампании с реальными людьми и реальной одеждой обычно сочетают классическую съёмку с созданными окружениями — с ясным согласием и правами всех, кто в кадре.</p>
<h2>Роскошь — это цельность</h2>
<p>Премиальной кампанию делает не один эффектный кадр, а цельность: один свет, ритм и сдержанность во всех форматах.</p>
<p>VERGHÉTHORN создаёт имиджевые фильмы и визуальный контент для брендов — с режиссурой как в кино.</p>` },
},
{
  slug: 'hotel-travel-video', date: '2026-11-08', img: '/media/a/hotel-travel-video.webp', page: 'nature',
  en: { title: 'Video for hotels and travel brands: how to sell a place', desc: 'How hotels, resorts, tourism brands and regions use video to sell a place — atmosphere, story, aerial shots and the right formats.',
    body: `<p>People do not book a room; they book a feeling — the view in the morning, the silence, the light at sunset. Video is the closest thing to being there, which is why hotels, resorts and tourism brands rely on it.</p>
<h2>Show the experience, not the inventory</h2>
<p>A list of rooms and amenities informs. A short story — arriving, the first look at the sea, dinner under the stars — makes people want to come. Plan the video around moments of a stay.</p>
<h2>Atmosphere sells</h2>
<p>Light and weather carry the mood: mist over the mountains, golden hour on the terrace, a quiet night sky. Choosing the right hour is as important as choosing the location.</p>
<h2>Aerial and wide shots</h2>
<p>Wide landscapes and aerial views explain where the place is and why it is special. They used to need drones, permits and the right weather; with AI production they are designed around the real character of the place.</p>
<h2>Formats for every channel</h2>
<ul><li>A 60–90 second destination film for the website and YouTube.</li><li>Vertical 15–30 second cuts for Reels and TikTok.</li><li>Silent loops for the website header and booking pages.</li></ul>
<h2>Be honest about the place</h2>
<p>Travel video must not mislead guests. Generated shots should stay true to the real location — its landscape, architecture and atmosphere — based on photos and references, and combined with real footage where accuracy matters.</p>
<p>VERGHÉTHORN creates destination films and travel videos for hotels, resorts, tourism brands and regions.</p>` },
  ru: { title: 'Видео для отелей и туризма: как продать место', desc: 'Как отели, курорты, туристические бренды и регионы используют видео, чтобы продать место: атмосфера, история, съёмки с высоты и нужные форматы.',
    body: `<p>Люди бронируют не номер, а ощущение — утренний вид, тишину, свет на закате. Видео ближе всего к тому, чтобы оказаться там, поэтому отели, курорты и туристические бренды делают на него ставку.</p>
<h2>Показывайте впечатления, а не перечень</h2>
<p>Список номеров и удобств информирует. Короткая история — приезд, первый взгляд на море, ужин под звёздами — вызывает желание приехать. Стройте видео вокруг моментов отдыха.</p>
<h2>Продаёт атмосфера</h2>
<p>Настроение передают свет и погода: туман над горами, золотой час на террасе, тихое ночное небо. Выбрать правильный час так же важно, как выбрать локацию.</p>
<h2>Общие планы и съёмка с высоты</h2>
<p>Широкие пейзажи и виды с высоты объясняют, где находится место и чем оно особенное. Раньше для этого нужны были дроны, разрешения и подходящая погода; в AI-производстве такие кадры создаются вокруг настоящего характера места.</p>
<h2>Форматы для каждого канала</h2>
<ul><li>Фильм о направлении на 60–90 секунд для сайта и YouTube.</li><li>Вертикальные версии на 15–30 секунд для Reels и TikTok.</li><li>Беззвучные циклы для шапки сайта и страниц бронирования.</li></ul>
<h2>Будьте честны в отношении места</h2>
<p>Туристическое видео не должно вводить гостей в заблуждение. Созданные кадры должны оставаться верными реальному месту — его пейзажу, архитектуре и атмосфере — на основе фото и референсов, а там, где важна точность, сочетаться с настоящей съёмкой.</p>
<p>VERGHÉTHORN создаёт фильмы о направлениях и видео для отелей, курортов, туристических брендов и регионов.</p>` },
},
{
  slug: 'brand-collaboration-product-placement', date: '2026-11-08', img: '/media/a/brand-collaboration-product-placement.webp', page: 'collab',
  en: { title: 'Brand collaborations and product placement: when the ad is the story', desc: 'How brand collaborations and product placement work in films and online content — natural integration, story first, approvals and distribution.',
    body: `<p>Viewers skip ads but watch stories. Brand collaborations put a brand inside content people actually want to see — a short film, a series or a creator’s video — instead of interrupting it.</p>
<h2>Product placement vs. collaboration</h2>
<p>Classic product placement puts a product on screen. A collaboration goes further: the brand’s values, product or place become part of the plot, and the content is created together with the brand from the start.</p>
<h2>Story first</h2>
<p>The most effective branded content works even without the brand — and becomes better with it. If the story only exists to show the product, viewers feel it. A natural role for the brand is the goal.</p>
<h2>How it works</h2>
<ul><li>The brand shares its values, audience and boundaries.</li><li>The studio proposes a story with a natural role for the brand.</li><li>The brand approves the story and the look before production.</li><li>The premiere is planned together on both sides’ channels.</li></ul>
<h2>Why it pays off</h2>
<p>People share stories that move them. A brand inside such a story travels with that feeling — further than a banner and with more trust than a pre-roll ad.</p>
<p>VERGHÉTHORN creates original AI films with natural brand integration — collaborations created together.</p>` },
  ru: { title: 'Коллаборации брендов и продакт-плейсмент: когда реклама становится историей', desc: 'Как работают коллаборации брендов и продакт-плейсмент в фильмах и онлайн-контенте: естественная интеграция, история прежде всего, согласования и дистрибуция.',
    body: `<p>Рекламу пропускают, а истории смотрят. Коллаборации брендов помещают бренд внутрь контента, который люди действительно хотят видеть, — короткометражки, сериала или видео автора, — вместо того чтобы его прерывать.</p>
<h2>Продакт-плейсмент и коллаборация</h2>
<p>Классический продакт-плейсмент показывает продукт в кадре. Коллаборация идёт дальше: ценности, продукт или место бренда становятся частью сюжета, а контент создаётся вместе с брендом с самого начала.</p>
<h2>Сначала история</h2>
<p>Самый сильный брендированный контент работает даже без бренда — и становится лучше вместе с ним. Если история существует только ради продукта, зритель это чувствует. Цель — естественная роль бренда.</p>
<h2>Как это устроено</h2>
<ul><li>Бренд рассказывает о своих ценностях, аудитории и границах.</li><li>Студия предлагает историю с естественной ролью для бренда.</li><li>Бренд утверждает историю и облик до начала производства.</li><li>Премьера планируется вместе — на каналах обеих сторон.</li></ul>
<h2>Почему это окупается</h2>
<p>Люди делятся историями, которые их тронули. Бренд внутри такой истории путешествует вместе с этим чувством — дальше, чем баннер, и с большим доверием, чем реклама перед видео.</p>
<p>VERGHÉTHORN создаёт оригинальные AI-фильмы с естественной интеграцией брендов — коллаборации, созданные вместе.</p>` },
},
];
