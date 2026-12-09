---
description: Apply an explicit one-off edit to dev_logs/ (log/cancel/reword a task, split/merge a file)
---

Apply the user's explicit instruction to `dev_logs/` directly. This is for a
one-off edit the user asked for in the moment — not for syncing the logs
with this session's own work (that's `/savelogs`).

Read `.claude/rules/dev-logs.md` first if you haven't this session — follow
its format exactly, don't invent a different one.

What this does, per the user's instruction:

- **Log a new task** — append a full block (header/body/stages per the
  standard) to `dev_logs/dev_logs.md`. Get the real current time for the
  header, don't guess it.
- **Cancel/drop a task** — don't just delete the block. Flip its header
  checkbox to `[~]`, append one line saying why it's cancelled, and move it
  to `dev_logs/complite_logs.md`, same as a finished task (see the
  standard's `[~]` status and example).
- **Reword/update an entry** — edit the body/stages/checkboxes in place.
  Keep the original date unless the user asks to change it.
- **Split a growing file** — per the standard's file-growth rule
  (several files in `dev_logs/`, one per topic).
- Anything else the user explicitly describes for `dev_logs/` — apply it
  directly, in the same format.

Only touch what the user actually asked about — this is a targeted edit,
not a full progress sync, so don't also sweep in unrelated task updates
from this session (that's what `/savelogs` is for). If a request doesn't
clearly map to an existing task or the standard's format, ask rather than
guessing.

After applying the change, confirm in one or two lines what was changed.
