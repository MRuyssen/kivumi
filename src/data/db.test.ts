import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it } from 'vitest';
import { openDatabase, type KivumiDatabase } from './db';

let db: KivumiDatabase | undefined;
afterEach(async () => {
  await db?.delete();
});

describe('openDatabase', () => {
  it('creates schema version 1 from the tables the modules declare', async () => {
    db = openDatabase({ blocks: 'id, spaceId, start' }, `test-${crypto.randomUUID()}`);
    await db.open();

    expect(db.verno).toBe(1);
    expect(db.tables.map((table) => table.name)).toEqual(['blocks']);
    expect(db.table('blocks').schema.primKey.name).toBe('id');
    expect(db.table('blocks').schema.indexes.map((index) => index.name)).toEqual(['spaceId', 'start']);
  });

  it('is called "kivumi" unless a test gives another name', () => {
    db = openDatabase({ blocks: 'id' });
    expect(db.name).toBe('kivumi');
  });
});
