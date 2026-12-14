# Rules for VERGHÉTHORN articles (verghethorn.com/articles/)

Owner's instruction: professional level, built on fresh worldwide research — never written from memory alone.
From 11.12.2026 to 10.01.2027: one article every day, topics in order from `tools/ARTICLES-PLAN.md` (aimed at people who need video, websites, apps, chatbots, AI agents, CRM or reports done). Before and after this run: three articles a week.

## 1. Research first (every time)
- Before writing, search the web for what happened **in the last 2–7 days** worldwide on the article's topic: industry news, company announcements, studies and reports, statements by directors, cinematographers, agencies and brands, festival and award news, new tools and equipment.
- Areas to scan: advertising and brand campaigns; cinema and filmmaking (lighting, new lamps/LED, cameras, lenses, colour, screenwriting, VFX, virtual production); AI video and image generation; product and launch videos; fashion and beauty campaigns (topics only); hotels, travel and tourism marketing; AI agents and voice assistants; social video (Reels, TikTok, YouTube Shorts); music videos; restaurant, real-estate and marketplace video.
- Use both English and Russian sources. Prefer primary or reputable sources (company newsrooms, trade press such as Variety, The Hollywood Reporter, Adweek, Ad Age, Campaign, Shots, No Film School, American Cinematographer, Sostav, AdIndex, Cossa).
- Pick what people actually want to know right now: the most discussed news, a practical change, a new technique — and connect it to what a brand needs.

## 2. Writing
- One article = one clear search intent (a question people type into Google/Yandex). Put the main keyword naturally into the title, description, first paragraph and one H2.
- Write two versions: English and Russian. Each is written natively for its audience (not word-for-word translation); Russian uses Russian search phrasing (e.g. «реклама для брендов», «производство рекламных роликов», «кинематографичная реклама»).
- 700–1000 words each. Structure: short intro → 4–6 H2 sections → practical takeaway → one closing line about how VERGHÉTHORN helps.
- Facts: every number, quote or claim about a company must come from a source found in this run and be listed in `sources` (title + URL). Never invent statistics, quotes, clients or results. Quotes under 15 words, attributed; otherwise paraphrase.
- Tone: confident, calm, expert, no hype, no clickbait. Short paragraphs.
- Do not repeat a topic already covered in `tools/articles.mjs`; vary topics across the week (e.g. Mon cinema craft, Wed brands/advertising, Fri AI/production or a niche: hotels, restaurants, real estate, marketplaces, music videos).

## 3. Content limits (site owner's rules)
- No alcohol in images or as a topic angle.
- Never present real brands' products as VERGHÉTHORN's work. Mention real campaigns only as news with a source.
- Fashion/beauty may be a topic, but no images of fashion models/women.
- No prices or quotes for VERGHÉTHORN services — send readers to /start/.

## 4. Linking
- Each article has `page` = the matching service (films, commercials, agents, collab, design, nature, websites, crm, chatbots, development); the page template adds the "Start a project" button, the service link and links to Instagram, YouTube and TikTok automatically.
- Where natural, link inside the body to 1–2 of our pages (`/commercials/`, `/films/`, `/ai-agents/`, `/product-design/`, `/collaborations/`) or earlier articles (`/articles/<slug>/`). The /ru/ prefix is added automatically for Russian.

## 5. Technical
- Add the article object at the TOP of the `ARTICLES` array in `tools/articles.mjs`: `{ slug, date: 'YYYY-MM-DD', img, page, sources: [[title, url], ...], en: { title, desc, body }, ru: { title, desc, body } }`.
- `slug`: short English keyword phrase, lowercase, hyphens. `desc`: 140–160 characters.
- `img`: one of the existing posters (`s-ads`, `s-films`, `s-collab`, `s-nature`, `p-pottery`, `c-fire`, `c-forest`, `c-ink`, `c-smoke`, `c-stars`, `reel`) or `/media/agent-call.webp`; choose the one that fits the topic and was used least recently.
- Body HTML: `<p>`, `<h2>`, `<ul>`/`<ol>` with `<li>`, `<b>`, `<a href="/...">`, and 1–2 `<figure><img ... loading="lazy"><figcaption>` illustrations. Escape backticks.
- Illustrations (owner: a few, Apple-like, in moderation): the hero `img` plus 1–2 inside the body — a real freely licensed photo (Unsplash; credit in the caption) or a clean SVG diagram in the site's colours (#f5f5f7, #1d1d1f, #0071e3), one per language if it has text. WebP, ~1200–1600 px, under 200 KB, meaningful `alt`. No AI images of real people or holy sites, no women/fashion models, no alcohol. Files go to `media/a/`.
- Then `node tools/build.mjs`, check the new pages exist in `articles/` and `ru/articles/`, check there are no errors, commit and push to `main`, and confirm the live URL returns 200.
- After the article is live, notify search engines: `python3 tools/indexnow.py <EN url> <RU url> https://verghethorn.com/articles/ https://verghethorn.com/ru/articles/` (IndexNow → Bing, Yandex and others; 200/202 = OK). Google picks up new pages from sitemap.xml (listed in robots.txt) on its own.

## 6. Send traffic to YouTube, TikTok and Instagram too
- Owner's goal: people who find an article in Google, Yandex or Bing should also go to VERGHÉTHORN's YouTube, TikTok and Instagram, not only the site. The template already ends every article with links to all three.
- In the body, where natural, add one sentence pointing to the channels (e.g. "We publish behind-the-scenes and new films on <a href="https://www.youtube.com/@verghethorn">YouTube</a>…"). Keep it to one mention; no spammy repetition.
- Check the channel feed `https://www.youtube.com/feeds/videos.xml?channel_id=UClRT2z7M7oB6hF0LhWz5ibA`. If one of its videos clearly fits the article topic (judge by title/description, not by a date-only title), set `yt: '<videoId>'` on the article — the page then shows that video (loads only on tap). If none fits, leave `yt` out.
