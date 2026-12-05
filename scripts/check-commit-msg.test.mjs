import { describe, expect, it } from 'vitest';
import { checkCommitMessage } from './check-commit-msg.mjs';

describe('checkCommitMessage', () => {
  it.each([
    'feat(routines): let both users add items to a cooking block (#42)',
    'fix(reminders): schedule one notification per block after sync (#57)',
    'test(routines): cover adding items from two devices (#42)',
    'chore: initial scaffold',
    'docs(adr): record the sync decision',
    'feat(calendar)!: replace the agenda view (#80)',
    'Merge pull request #42 from maarten/story/42-cooking-items',
  ])('accepts "%s"', (message) => {
    expect(checkCommitMessage(message).ok).toBe(true);
  });

  it.each([
    ['added stuff', 'Use'],
    ['feat(routines): add items to a cooking block', 'issue number'],
    ['feature(routines): add items (#42)', 'Unknown type'],
    ['feat(Routines): add items (#42)', 'Use'],
  ])('rejects "%s"', (message, reason) => {
    const result = checkCommitMessage(message);
    expect(result.ok).toBe(false);
    expect(result.reason).toContain(reason);
  });
});
