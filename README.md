# verghethorn.com

Сайт студии VERGHÉTHORN и проекты студии. Публикация — GitHub Pages с ветки `main`.

| Папка | Что это |
|---|---|
| корень, `ru/` | сайт студии (EN и RU) |
| `hermesexpo/b/` | сайт HermesExpo International (готовая копия, правится в своём репозитории) |
| `hermes/` | Hermes CRM (готовая сборка) |
| `nakhlio/`, `magaam/` | Nakhlio и Magaam (готовая копия, правится в своём репозитории) |
| `tools/` | исходники сайта студии и сборка |

## Сборка сайта студии
- Тексты: `tools/content.mjs` (EN) и `tools/content.ru.mjs` (RU), главная — `tools/imm.mjs`, услуги разработки — `tools/biz.mjs`, статьи — `tools/articles.mjs`.
- Сборка: `node tools/build.mjs` — страницы, `sitemap.xml`, `404.html`.

Правки — в отдельной ветке и через pull request в `main`.
