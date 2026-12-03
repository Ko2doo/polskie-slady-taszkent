## [x] 2026-12-03 16:31 — Система dev_logs, /savelogs, /updatelogs и строгий хук контекста

Перенесено из nsk-tools: `dev_logs/`, команды `/savelogs` и `/updatelogs`, правило `.claude/rules/dev-logs.md`, хук `context.mjs` с порогами 200k/400k/600k (напоминание, требование `/savelogs`, блокировка). Добавлен хук `session-start.mjs`, который подкладывает открытые задачи в контекст при старте сессии. Harness обновлён под всё это.
