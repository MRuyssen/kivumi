import type { KivumiModule } from '../../core/module';
import { CalendarView } from './CalendarView';

export const calendarModule: KivumiModule = {
  id: 'calendar',
  label: 'Calendar',
  order: 1,
  View: CalendarView,
};
