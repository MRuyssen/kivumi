import { describe, expect, it } from 'vitest';
import { compareKeys, createTranslate } from './translate';

describe('createTranslate', () => {
  const t = createTranslate({
    'calendar.label': 'Calendar',
    'reminders.startsIn': '{{title}} starts in {{minutes}} minutes',
  });

  it('returns the text for a key', () => {
    expect(t('calendar.label')).toBe('Calendar');
  });

  it('fills in placeholders by name', () => {
    expect(t('reminders.startsIn', { title: 'Cooking', minutes: 10 })).toBe('Cooking starts in 10 minutes');
  });

  it('leaves a placeholder without a value as it is', () => {
    expect(t('reminders.startsIn', { title: 'Cooking' })).toBe('Cooking starts in {{minutes}} minutes');
  });

  it('shows the key itself when it has no text, so it is easy to spot', () => {
    expect(t('focus.missing')).toBe('focus.missing');
  });
});

describe('compareKeys', () => {
  it('lists the keys each language is missing', () => {
    const result = compareKeys({
      en: { 'app.name': 'Kivumi', 'app.language': 'Language' },
      ja: { 'app.name': 'Kivumi', 'app.modules': 'メニュー' },
    });
    expect(result).toEqual({ missingInEn: ['app.modules'], missingInJa: ['app.language'] });
  });
});
