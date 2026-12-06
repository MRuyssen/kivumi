#!/usr/bin/env node
// Enforces Kivumi's commit format (see .claude/skills/kivumi-github-workflow):
//   <type>(<module>): <summary> (#<issue>)
// The issue number is required for feat, fix, test, refactor and perf;
// optional for chore, docs, ci and build (repo housekeeping without an issue).
// Commits never carry Claude or Anthropic attribution (Co-Authored-By trailer,
// "Generated with Claude Code"): Maarten's rule, see the skill.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const TYPES = ['feat', 'fix', 'test', 'refactor', 'perf', 'chore', 'docs', 'ci', 'build'];
const NEEDS_ISSUE = new Set(['feat', 'fix', 'test', 'refactor', 'perf']);
const HEADER = /^(?<type>[a-z]+)(?:\((?<scope>[a-z0-9-]+)\))?(?<breaking>!)?: (?<summary>.+?)(?: \(#(?<issue>\d+)\))?$/;

const CLAUDE_ATTRIBUTION = [
  /^co-authored-by:.*(claude|anthropic)/im,
  /noreply@anthropic\.com/i,
  /generated with \[?claude/i,
];

export function checkCommitMessage(message) {
  if (CLAUDE_ATTRIBUTION.some((pattern) => pattern.test(message))) {
    return { ok: false, reason: 'Remove the Claude attribution: no "Co-Authored-By: Claude" or "Generated with Claude Code" lines.' };
  }
  const header = message.split('\n')[0].trim();
  if (/^(Merge|Revert) /.test(header)) return { ok: true };
  if (header.length > 100) return { ok: false, reason: 'First line is longer than 100 characters.' };

  const match = HEADER.exec(header);
  if (!match) {
    return { ok: false, reason: 'Use "<type>(<module>): <summary> (#<issue>)", e.g. "feat(routines): add items to a cooking block (#42)".' };
  }
  const { type, issue } = match.groups;
  if (!TYPES.includes(type)) return { ok: false, reason: `Unknown type "${type}". Use one of: ${TYPES.join(', ')}.` };
  if (NEEDS_ISSUE.has(type) && !issue) return { ok: false, reason: `"${type}" commits end with the issue number, e.g. "(#42)".` };
  return { ok: true };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  const message = readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => !line.startsWith('#'))
    .join('\n');
  const result = checkCommitMessage(message);
  if (!result.ok) {
    console.error(`\n✖ Commit message rejected: ${result.reason}\n  Got: "${message.split('\n')[0]}"\n`);
    process.exit(1);
  }
}
