import { describe, expect, it } from 'vitest';
import { createRegistry } from './registry';
import type { KivumiModule } from './module';

const View = () => null;
const module = (overrides: Partial<KivumiModule>): KivumiModule => {
  const id = overrides.id ?? 'calendar';
  return {
    id,
    labelKey: `${id}.label`,
    order: 1,
    View,
    messages: { en: { [`${id}.label`]: id }, ja: { [`${id}.label`]: id } },
    ...overrides,
  };
};

describe('createRegistry', () => {
  it('orders modules for navigation by their order value', () => {
    const registry = createRegistry([
      module({ id: 'focus', order: 3 }),
      module({ id: 'calendar', order: 1 }),
      module({ id: 'routines', order: 2 }),
    ]);
    expect(registry.modules.map((m) => m.id)).toEqual(['calendar', 'routines', 'focus']);
  });

  it('rejects two modules with the same id', () => {
    expect(() => createRegistry([module({}), module({ order: 2 })])).toThrow('Duplicate module id "calendar"');
  });

  it('merges the tables of all modules', () => {
    const registry = createRegistry([
      module({ id: 'calendar', tables: { blocks: 'id, spaceId, start' } }),
      module({ id: 'routines', tables: { templates: 'id, spaceId' } }),
    ]);
    expect(registry.tables).toEqual({ blocks: 'id, spaceId, start', templates: 'id, spaceId' });
  });

  it('rejects a table claimed by two modules', () => {
    expect(() =>
      createRegistry([
        module({ id: 'calendar', tables: { blocks: 'id' } }),
        module({ id: 'routines', tables: { blocks: 'id' } }),
      ]),
    ).toThrow('Table "blocks" is claimed by both "calendar" and "routines"');
  });

  it('finds a module by id', () => {
    const registry = createRegistry([module({})]);
    expect(registry.get('calendar')?.labelKey).toBe('calendar.label');
    expect(registry.get('missing')).toBeUndefined();
  });

  it('merges the messages of all modules with the core messages, per language', () => {
    const registry = createRegistry([
      module({ id: 'calendar', messages: { en: { 'calendar.label': 'Calendar' }, ja: { 'calendar.label': 'カレンダー' } } }),
      module({ id: 'focus', messages: { en: { 'focus.label': 'Focus' }, ja: { 'focus.label': '集中' } } }),
    ]);
    expect(registry.messages.en).toMatchObject({ 'app.language': 'Language', 'calendar.label': 'Calendar', 'focus.label': 'Focus' });
    expect(registry.messages.ja).toMatchObject({ 'app.language': '言語', 'calendar.label': 'カレンダー', 'focus.label': '集中' });
  });

  it('rejects a message key outside the module namespace', () => {
    expect(() =>
      createRegistry([module({ id: 'focus', messages: { en: { 'calendar.label': 'x' }, ja: { 'calendar.label': 'x' } } })]),
    ).toThrow('Module "focus" defines message "calendar.label"; its keys start with "focus."');
  });
});
