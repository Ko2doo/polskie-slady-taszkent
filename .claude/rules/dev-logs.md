---
paths:
  - "dev_logs/**"
  - ".claude/commands/**"
---

# dev_logs — the task log kept between sessions

Goal: don't bloat a new session's context. Instead of re-reading chat history, the agent gets
`dev_logs/dev_logs.md` — only what's still not done. Finished work moves to
`dev_logs/complite_logs.md` and isn't loaded by default.

## Required

- **Session start:** the `SessionStart` hook (`.claude/hooks/session-start.mjs`) puts
  `dev_logs/dev_logs.md` into context. If it didn't arrive (no hook output), read the file
  yourself first. Tell the human in a line or two what is still open before starting work.
  `dev_logs/complite_logs.md` is reference only — don't read it unless asked.
- All tasks (app, harness, tooling) live in the one file `dev_logs/dev_logs.md` — no split by type.
- **Every task is logged when it starts, before the first edit.** A task that takes more than
  one step or outlives one reply (a migration, a feature, a refactoring, a harness change) gets
  its open block with stages in `dev_logs/dev_logs.md` first — following the `/updatelogs`
  procedure — and its stage checkboxes are ticked as steps finish (`/savelogs` procedure). An
  empty log while real work is under way is a bug: the next session would start blind. A
  one-reply question or a one-line fix is not a task.
- **Don't hand-edit `dev_logs/` ad hoc.** `/savelogs` (`.claude/commands/savelogs.md`) syncs
  the logs with this session's own progress; `/updatelogs` (`.claude/commands/updatelogs.md`)
  applies an explicit one-off edit the human asked for (log, cancel, reword a task, split a
  file). The context hook (`.claude/hooks/context.mjs`) triggers `/savelogs` by itself as the
  context fills up — see `.claude/rules/maintaining-this-harness.md` → "Hooks".
- Break a large task into stages with checkboxes right when it's logged, not after the fact.
  Execute stages without asking, as long as the decision is already covered by the harness —
  ask only where it's genuinely ambiguous. The "stop after each step and report" rule
  (`harness/git-workflow.md`) still applies between steps.
- Logging is not committing: `dev_logs/` is a working-tree file like any other; the human
  commits it with the rest.

## File-growth rule

- `dev_logs/dev_logs.md` must not grow forever. Once a task is done, its block is moved (cut
  out) into `dev_logs/complite_logs.md`; only unfinished tasks stay in `dev_logs/dev_logs.md`.
- If it's still large after moving finished work out (several big tasks in parallel), split it
  into several files (`dev_logs/<name>.md`, one per topic).

## Language

This rule file and the commands are English, like code. The log *entries* in `dev_logs/` are
**Russian** — the human reads them too.

## Format

Each task is its own block, `.md`, no footer:

```
## [ ] YYYY-MM-DD HH:MM — Task title
```

- Date + time (24h, local) — when the task was logged or last meaningfully updated. Get the
  real time (`date "+%Y-%m-%d %H:%M"`), don't guess or reuse an earlier timestamp.
- The header checkbox is the status:
  - `[ ]` — open.
  - `[x]` — done: move the block to `dev_logs/complite_logs.md`.
  - `[~]` — cancelled / decided against: append one line `Отменено: <why>`, then move the
    block to `dev_logs/complite_logs.md` like a done task (keeps the "why not X" reasoning).
- Body: what the task is, 1–3 sentences, Russian. No excess detail, no chat transcript.
- Stages (for a large task), right under the body:

```
### Этапы
- [ ] Stage 1 — short description
- [ ] Stage 2 — short description
```

## Example

```markdown
## [ ] 2026-11-18 14:52 — Проверка экспорта точек на устройстве

Проверить на реальном Android: share sheet, выбор .json через file chooser, круг
экспорт → импорт.

### Этапы

- [ ] Экспорт через share sheet (файл приходит в Drive/Files)
- [ ] Выбор .json в file chooser
- [ ] Круг экспорт → импорт
```
