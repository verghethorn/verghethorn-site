# Заявки и уведомления сайта

Две функции Supabase (проект `fcbqgqecuydxscocuwej`), которые принимают данные с verghethorn.com и пишут владельцу в Telegram:

- `site-lead` — форма заявки на страницах «Разработка», «CRM», «Сайты», «Чат-боты» → таблица `site_leads` → Telegram.
- `site-click` — нажатие на контакт (Telegram, WhatsApp, почта, соцсети) → таблица `site_clicks` → Telegram.

Нужны: секрет `TELEGRAM_BOT_TOKEN` и строка `owner_tg_chat_id` в таблице `settings`.
Здесь копия кода; работает версия, развёрнутая в Supabase.
