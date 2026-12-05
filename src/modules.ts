/**
 * Composition root: the ONLY file that imports feature modules.
 * Add a feature = one import + one entry. Remove a feature = delete its folder + its line here.
 */
import { createRegistry } from './core/registry';
import { calendarModule } from './features/calendar';

export const registry = createRegistry([calendarModule]);
