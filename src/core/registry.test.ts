import { describe, expect, it } from 'vitest';
import { createRegistry } from './registry';
import type { KivumiModule } from './module';

const View = () => null;
const module = (overrides: Partial<KivumiModule>): KivumiModule => ({
  id: 'calendar',
  label: 'Calendar',
  order: 1,
  View,
  ...overrides,
});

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
    expect(() => createRegistry([module({}), module({ label: 'Other' })])).toThrow(
      'Duplicate module id "calendar"',
    );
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
    expect(registry.get('calendar')?.label).toBe('Calendar');
    expect(registry.get('missing')).toBeUndefined();
  });
});
