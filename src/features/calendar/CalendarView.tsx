import { useMemo } from 'react';
import { DayFlowCalendar, useCalendarApp } from '@dayflow/react';
import './calendar.css';
import { useI18n } from '../../core/i18n/I18nProvider';
import { calendarConfig } from './calendar-config';

export function CalendarView() {
  const { t, language } = useI18n();
  const config = useMemo(() => calendarConfig(language), [language]);
  const calendar = useCalendarApp(config);

  return (
    <section aria-labelledby="calendar-heading" className="flex h-[calc(100dvh-4.5rem)] flex-col p-2 sm:p-4">
      <h2 id="calendar-heading" className="sr-only">
        {t('calendar.label')}
      </h2>
      <div className="min-h-0 flex-1">
        <DayFlowCalendar calendar={calendar} />
      </div>
    </section>
  );
}
