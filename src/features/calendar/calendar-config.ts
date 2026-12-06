import { createWeekView, ViewType, type CalendarAppConfig } from '@dayflow/core';
import { createLocalizationPlugin, ja } from '@dayflow/plugin-localization';
import type { Language } from '../../core/i18n/types';

/**
 * DayFlow's settings for Kivumi's calendar in the given language.
 *
 * Read-only for now: blocks are created and moved through the blocks repository once
 * those stories land (#15, #16), never only inside DayFlow (dayflow-calendar skill).
 */
export function calendarConfig(language: Language): CalendarAppConfig {
  return {
    views: [createWeekView({ timeFormat: '24h' })],
    defaultView: ViewType.WEEK,
    plugins: [createLocalizationPlugin({ locales: [ja] })],
    events: [],
    locale: language,
    timeFormat: '24h',
    readOnly: true,
  };
}
