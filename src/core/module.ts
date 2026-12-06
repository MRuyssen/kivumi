import type { ComponentType } from 'react';
import type { Messages } from './i18n/types';

/**
 * The contract every feature module implements.
 *
 * Features live in src/features/<id>/ and export one KivumiModule.
 * The core never imports a feature; src/modules.ts is the only file that does.
 */
export interface KivumiModule {
  /** Unique, kebab-case id; also the folder name under src/features/. */
  id: string;
  /** Translation key of the module's name in the navigation, e.g. "calendar.label". */
  labelKey: string;
  /** Position in the navigation, lowest first. */
  order: number;
  /** The screen this module shows when selected. */
  View: ComponentType;
  /** The module's texts in English and Japanese. Every key starts with "<id>.". */
  messages: Messages;
  /**
   * Dexie table definitions this module owns, e.g. { blocks: 'id, spaceId, start' }.
   * Tables of a removed module stay in the database, unused.
   */
  tables?: Record<string, string>;
}
