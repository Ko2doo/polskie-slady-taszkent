// SessionStart: hands the open-task log (dev_logs/dev_logs.md) to the model before the first
// prompt, so every session starts knowing what is done and what is left
// (.claude/rules/dev-logs.md). A missing or empty log is a note, not an error.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECT_DIR, remind } from './lib.mjs';

const OPEN_LOG = 'dev_logs/dev_logs.md';

const logPath = join(PROJECT_DIR, OPEN_LOG);
const content = existsSync(logPath) ? readFileSync(logPath, 'utf8').trim() : '';

remind(
  'SessionStart',
  content
    ? `Open tasks from ${OPEN_LOG} (read at session start, per .claude/rules/dev-logs.md). ` +
        `Tell the human briefly what is still open before starting work:\n\n${content}`
    : `${OPEN_LOG} is missing or empty: no open tasks are logged. Format and rules: .claude/rules/dev-logs.md.`,
);
