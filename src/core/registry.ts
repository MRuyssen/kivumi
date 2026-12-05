import type { KivumiModule } from './module';

export interface Registry {
  /** Modules in navigation order. */
  modules: readonly KivumiModule[];
  /** All Dexie table definitions, merged across modules. */
  tables: Readonly<Record<string, string>>;
  get(id: string): KivumiModule | undefined;
}

/**
 * Builds the app's registry from the module list in src/modules.ts.
 * Fails fast on duplicate module ids or on two modules claiming the same table,
 * so a bad registration breaks at startup and in unit tests, not at runtime.
 */
export function createRegistry(list: readonly KivumiModule[]): Registry {
  const ids = new Set<string>();
  const tables: Record<string, string> = {};
  const owners: Record<string, string> = {};

  for (const module of list) {
    if (ids.has(module.id)) {
      throw new Error(`Duplicate module id "${module.id}"`);
    }
    ids.add(module.id);

    for (const [table, schema] of Object.entries(module.tables ?? {})) {
      const owner = owners[table];
      if (owner !== undefined) {
        throw new Error(`Table "${table}" is claimed by both "${owner}" and "${module.id}"`);
      }
      owners[table] = module.id;
      tables[table] = schema;
    }
  }

  const modules = [...list].sort((a, b) => a.order - b.order);
  return {
    modules,
    tables,
    get: (id) => modules.find((module) => module.id === id),
  };
}
