---
name: dayflow-calendar
description: How Kivumi uses the DayFlow calendar library (@dayflow/react 3.8.1): spaces as calendars, day/week/month/agenda views, per-view block rendering, drag-and-drop, tasks, and persisting every change through Kivumi's own data layer. Use whenever Kivumi code touches the calendar, views, events, blocks on the timeline or anything imported from @dayflow/*.
---

# DayFlow in Kivumi

DayFlow ([dayflow-js/calendar](https://github.com/dayflow-js/calendar), MIT) draws Kivumi's calendar. It is installed from npm and pinned; Kivumi never forks or edits it. Upgrade on purpose, read the changelog first.

Before using an API you haven't used in this repo yet, read its page from the docs index at https://calendar.dayflow.studio/llms.txt rather than guessing: the library is young and moves fast.

## Packages

| Package | Use |
| --- | --- |
| `@dayflow/react` | `DayFlowCalendar`, `useCalendarApp` |
| `@dayflow/core` | View factories (`createDayView`, `createWeekView`, `createMonthView`, `createAgendaView`), `createEvent`, `createEventsPlugin`, styles |
| `@dayflow/plugin-drag` | Move and resize blocks |
| `@dayflow/plugin-localization` | Calendar strings in Japanese (`ja` locale) |
| `@dayflow/plugin-board` | Later phase: Kanban view of tasks |

Versions are pinned exactly: core and react 3.8.1; the plugins version separately (plugin-drag 1.6.2, plugin-localization 1.7.0).

Not used: the CalDAV, Google and Outlook sync packages (Kivumi has no external calendars) and anything from DayFlow Pro.

## How Kivumi maps onto DayFlow

- **Spaces are DayFlow calendars.** Each space (Maarten, Eri, Household) is a calendar with its own `colors`, `isVisible` for the show/hide toggles, and `readOnly: true` when it's the other person's shared personal space.
- **Blocks are DayFlow events.** Inbox tasks and checklist work use `kind: 'task'`. A private block from the other person's space is passed in already reduced to "Busy" plus its time; DayFlow never receives the hidden details.
- **Views:** day, week, month and agenda, switchable from one control. Year view isn't in scope.
- **Per-view density** through DayFlow's content slots: month shows title and colour; week shows title and time; day shows title, time, progress (for example 3/5) and the first items; the detail panel shows everything.

## Kivumi's data is the source of truth

DayFlow holds a view of the data, not the data. Every change a person makes in the calendar goes through DayFlow's callbacks (`onEventCreate`, `onEventUpdate`, `onEventDrop`, `onEventResize`, `onEventDelete`, `onEventsUpdate`) into Kivumi's repositories in `src/data/`. The calendar then re-renders from the repository's live query. Never keep state only inside DayFlow.

Times: repositories store UTC with a time zone; convert at the boundary so DayFlow receives `Date` objects in the viewer's local time.

## Setup in Kivumi

- `src/features/calendar/calendar-config.ts` builds DayFlow's config from the app language (`locale`, the `ja` locale from the localization plugin, 24-hour times).
- **Styles:** DayFlow's `styles.css` bundles its own unlayered Tailwind reset, which would override Kivumi's utilities. `calendar.css` imports it into the `dayflow` cascade layer; `index.html` declares the layer order (properties, theme, base, dayflow, components, utilities) before any stylesheet loads. Kivumi overrides of DayFlow styles go in `@layer components`. DayFlow's fixed calendar height is replaced by 100% of the calendar section there.
- **Unit tests:** jsdom has no `matchMedia`; `src/test-setup.ts` stubs it so DayFlow renders its desktop layout.

## Mobile

DayFlow has mobile layouts and touch-aware drag. Check drag-and-drop on a real Android phone early: it is the most demanding interaction in the app.

## Testing

- Pure mapping logic (space → calendar, block → event, private → Busy) gets Vitest unit tests.
- UI scenarios locate the calendar by role and visible text in `tests/shared/`, so they run in Playwright and in Mobilewright.
