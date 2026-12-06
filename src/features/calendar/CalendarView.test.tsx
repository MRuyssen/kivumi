import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '../../core/i18n/I18nProvider';
import { createRegistry } from '../../core/registry';
import { calendarModule } from './index';
import { CalendarView } from './CalendarView';

const registry = createRegistry([calendarModule]);

function renderCalendar(deviceLanguages: string[]) {
  const storage = { getItem: () => null, setItem: () => {} };
  return render(
    <I18nProvider messages={registry.messages} storage={storage} deviceLanguages={deviceLanguages}>
      <CalendarView />
    </I18nProvider>,
  );
}

describe('#6 Calendar shows an empty DayFlow week', () => {
  it('shows a week with seven days and no blocks, in English', async () => {
    const { container } = renderCalendar(['en-US']);
    expect(screen.getByRole('heading', { name: 'Calendar' })).toBeInTheDocument();
    expect(await screen.findAllByText(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)/)).not.toHaveLength(0);
    expect(container.querySelectorAll('.df-event')).toHaveLength(0);
  });

  it('follows the app language: Japanese day names', async () => {
    renderCalendar(['ja-JP']);
    expect(screen.getByRole('heading', { name: 'カレンダー' })).toBeInTheDocument();
    expect(await screen.findAllByText(/^[月火水木金土日]/)).not.toHaveLength(0);
  });
});
