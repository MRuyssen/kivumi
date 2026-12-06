import type { KivumiModule } from './module';
import { coreMessages } from './messages';
import { LANGUAGES, type Messages } from './i18n/types';

export interface Registry {
  /** Modules in navigation order. */
  modules: readonly KivumiModule[];
  /** All Dexie table definitions, merged across modules. */
  tables: Readonly<Record<string, string>>;
  /** The core's texts and every module's texts, merged per language. */
  messages: Messages;
  get(id: string): KivumiModule | undefined;
}

/**
 * Builds the app's registry from the module list in src/modules.ts.
 * Fails fast on duplicate module ids, on two modules claiming the same table, and on
 * a module defining texts outside its own namespace, so a bad registration breaks at
 * startup and in unit tests, not at runtime.
 */
export function createRegistry(list: readonly KivumiModule[]): Registry {
  const ids = new Set<string>();
  const tables: Record<string, string> = {};
  const owners: Record<string, string> = {};
  const messages: Messages = { en: { ...coreMessages.en }, ja: { ...coreMessages.ja } };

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

    for (const language of LANGUAGES) {
      for (const [key, text] of Object.entries(module.messages[language])) {
        if (!key.startsWith(`${module.id}.`)) {
          throw new Error(`Module "${module.id}" defines message "${key}"; its keys start with "${module.id}."`);
        }
        messages[language][key] = text;
      }
    }
  }

  const modules = [...list].sort((a, b) => a.order - b.order);
  return {
    modules,
    tables,
    messages,
    get: (id) => modules.find((module) => module.id === id),
  };
}
