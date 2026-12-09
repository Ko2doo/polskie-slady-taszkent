// UserPromptSubmit + Stop: the context budget.
//  - UserPromptSubmit, >= WARN_LOW: non-blocking reminder to the model to tell the human
//    it's time to think about logging progress via /savelogs.
//  - UserPromptSubmit, >= WARN_HIGH: non-blocking reminder to actually run /savelogs now.
//  - UserPromptSubmit, >= LIMIT_TOKENS: refuse new prompts; "--force" in the prompt lets one through.
//  - Stop, >= LIMIT_TOKENS: ask the model once per session to run /savelogs and hand off.
import { readFileSync } from 'node:fs';
import { block, readInput, remind, sessionMemory } from './lib.mjs';

const WARN_LOW = 200_000;
const WARN_HIGH = 400_000;
const LIMIT_TOKENS = 600_000;
const FORCE_FLAG = '--force';

/**
 * Size of the main conversation's context, from the usage of its last assistant message.
 * @param {string | undefined} transcriptPath - the session's transcript file
 * @returns {number} tokens, 0 when unknown
 */
function contextTokens(transcriptPath) {
  if (!transcriptPath) return 0;
  const lines = readFileSync(transcriptPath, 'utf8').split('\n');
  for (let index = lines.length - 1; index >= 0; index--) {
    if (!lines[index]) continue;
    let entry;
    try {
      entry = JSON.parse(lines[index]);
    } catch {
      continue;
    }
    const usage = entry.message?.usage;
    if (entry.type !== 'assistant' || entry.isSidechain || !usage) continue;
    return (usage.input_tokens ?? 0) + (usage.cache_read_input_tokens ?? 0) + (usage.cache_creation_input_tokens ?? 0);
  }
  return 0;
}

const input = readInput();
const tokens = contextTokens(input.transcript_path);
const thousands = Math.round(tokens / 1000);
const memory = sessionMemory('context', input.session_id);
const flags = memory.read();

if (input.hook_event_name === 'UserPromptSubmit') {
  if (tokens >= LIMIT_TOKENS) {
    if (input.prompt?.includes(FORCE_FLAG)) process.exit(0);
    block(
      `Context is ~${thousands}k tokens (limit ${LIMIT_TOKENS / 1000}k). Run /savelogs in this session first, ` +
        `then start a new session; add ${FORCE_FLAG} to continue anyway.`,
    );
  }

  if (tokens >= WARN_HIGH && !flags.warnedHigh) {
    memory.write({ ...flags, warnedHigh: true });
    remind(
      'UserPromptSubmit',
      `Context is ~${thousands}k tokens (over ${WARN_HIGH / 1000}k). Before anything else this turn, run the ` +
        '/savelogs procedure (see .claude/commands/savelogs.md) to update dev_logs/, then ' +
        'tell the human in chat that you just did this.',
    );
  }

  if (tokens >= WARN_LOW && !flags.warnedLow) {
    memory.write({ ...flags, warnedLow: true });
    remind(
      'UserPromptSubmit',
      `Context is ~${thousands}k tokens (over ${WARN_LOW / 1000}k). Mention to the human in chat that it's ` +
        'worth running /savelogs soon to record progress — not urgent yet, just a heads-up.',
    );
  }

  process.exit(0);
}

// Stop
if (tokens < LIMIT_TOKENS) process.exit(0);
if (input.stop_hook_active || flags.handoverRequested) process.exit(0);
memory.write({ ...flags, handoverRequested: true });
block(
  `Context is ~${thousands}k tokens, over the ${LIMIT_TOKENS / 1000}k limit. Do not start anything new: run the ` +
    '/savelogs procedure (see .claude/commands/savelogs.md) to update dev_logs/ with what is ' +
    'done and what is left, leave the working tree coherent, then tell the human to continue in a fresh session.',
);
