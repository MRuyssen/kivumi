import type { ComponentType } from 'react';

/**
 * The contract every feature module implements.
 *
 * Features live in src/features/<id>/ and export one KivumiModule.
 * The core never imports a feature; src/modules.ts is the only file that does.
 */
export interface KivumiModule {
  /** Unique, kebab-case id; also the folder name under src/features/. */
  id: string;
  /** Label for navigation. Becomes a translation key once i18n lands. */
  label: string;
  /** Position in the navigation, lowest first. */
  order: number;
  /** The screen this module shows when selected. */
  View: ComponentType;
  /**
   * Dexie table definitions this module owns, e.g. { blocks: 'id, spaceId, start' }.
   * Tables of a removed module stay in the database, unused.
   */
  tables?: Record<string, string>;
}
