import type { KivumiModule } from '../../core/module';
import { CalendarView } from './CalendarView';
import { calendarMessages } from './messages';

export const calendarModule: KivumiModule = {
  id: 'calendar',
  labelKey: 'calendar.label',
  order: 1,
  View: CalendarView,
  messages: calendarMessages,
  tables: { blocks: 'id, spaceId, start' },
};
