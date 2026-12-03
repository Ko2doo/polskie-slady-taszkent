---
description: Sync dev_logs/ with this session's actual progress
---

Sync the task log in `dev_logs/` with what this session actually did. This
is for _session progress_, not for an explicit one-off edit the user asked
for (logging something they just described, cancelling a task, rewording an
entry) — that's `/updatelogs` instead.

Read `.claude/rules/dev-logs.md` first if you haven't this session — follow
its format exactly, don't invent a different one.

Steps:

1. Read the current `dev_logs/dev_logs.md` and `dev_logs/complite_logs.md`
   (create either if missing — empty file is fine, don't add a header).
2. From this session's work, figure out which logged tasks are now fully
   done (or were done but never logged), which are still in progress or
   pending (including partial stage progress), and any new task that came
   up and should be logged.
3. Apply those changes per the standard: move finished tasks into
   `dev_logs/complite_logs.md` (`[x]`), update stage checkboxes on open
   ones, add newly-discovered tasks/stages, split a file that's grown too
   large.
4. Keep entries short — one to three sentences per task body, per the
   standard. Don't paste raw chat transcript.

Do not ask the user before doing this — the format and rules are fully
specified in `.claude/rules/dev-logs.md`. Only ask if you genuinely can't
tell whether a task is done or still open.
