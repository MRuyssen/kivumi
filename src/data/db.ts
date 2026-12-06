import { Dexie, type EntityTable } from 'dexie';
import type { Block } from '../core/block';

export const DATABASE_NAME = 'kivumi';

export type KivumiDatabase = Dexie & {
  blocks: EntityTable<Block, 'id'>;
};

/**
 * Opens Kivumi's one database. The tables come from the modules (registry.tables).
 *
 * Version 1 is the first released schema; src/modules.test.ts pins it. When a module's
 * tables change, write version 1 out here as a fixed object and add
 * db.version(2).stores(tables).upgrade(...) with a test (dexie-data skill).
 */
export function openDatabase(tables: Readonly<Record<string, string>>, name = DATABASE_NAME): KivumiDatabase {
  const db = new Dexie(name) as KivumiDatabase;
  db.version(1).stores(tables);
  return db;
}
