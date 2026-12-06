import { describe, expect, it } from 'vitest';
import { compareKeys } from './core/i18n/translate';
import { registry } from './modules';

describe('#4 Every text has both languages', () => {
  it('English and Japanese contain exactly the same keys, for the core and every module', () => {
    expect(compareKeys(registry.messages)).toEqual({ missingInEn: [], missingInJa: [] });
  });

  it('every module label has a text', () => {
    for (const module of registry.modules) {
      expect(registry.messages.en[module.labelKey], module.id).toBeTruthy();
    }
  });
});
