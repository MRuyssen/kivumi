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

describe('database schema', () => {
  it('the modules declare exactly the tables of schema version 1', () => {
    // Version 1 is released. If this fails, a module changed its tables: add schema
    // version 2 in src/data/db.ts with an upgrade and a test, then update this list.
    expect(registry.tables).toEqual({ blocks: 'id, spaceId, start' });
  });
});
