import { useI18n } from '../../core/i18n/I18nProvider';

export function CalendarView() {
  const { t } = useI18n();
  return (
    <section aria-labelledby="calendar-heading" className="p-6">
      <h2 id="calendar-heading" className="text-lg font-semibold">
        {t('calendar.label')}
      </h2>
      <p className="mt-2 text-sm text-neutral-600">{t('calendar.comingSoon')}</p>
    </section>
  );
}
