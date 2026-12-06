# ADR-002: DayFlow as the calendar, installed from npm and pinned

## Status
Accepted

## Date
2026-12-05

## Context
Kivumi needs switchable day, week, month and agenda views, drag-and-drop, mobile layouts, multiple colour-coded calendars and Japanese. Building that from scratch would take most of the project's time.

## Decision
Use DayFlow (`@dayflow/react`, `@dayflow/core`, `@dayflow/plugin-drag`, `@dayflow/plugin-localization`; later `@dayflow/plugin-board`), MIT, core and react at version 3.8.1, installed from npm with exact versions (the plugins have their own version numbers: plugin-drag 1.6.2, plugin-localization 1.7.0). Kivumi's data layer stays the source of truth; DayFlow renders it and reports changes through its callbacks. See the `dayflow-calendar` skill.

## Alternatives Considered

### Forking DayFlow
Only needed to change its internals; a public fork can't be made private, and updates would have to be merged by hand.

### Copying its source into the repo
Loses easy upgrades and still carries the MIT notice.

### Other calendars (EventCalendar, Schedule-X, FullCalendar)
EventCalendar (MIT) is a good fallback. Schedule-X keeps drag-and-drop in paid packages. FullCalendar's free edition lacks the board view.

## Consequences
- The app's own code stays unlicensed (the repo itself is public, see ADR-008); DayFlow's MIT notice goes on an in-app licences screen.
- DayFlow is young (v3.8): upgrades are deliberate, one per PR, after reading its changelog.
- DayFlow Pro and its CalDAV, Google and Outlook sync packages are not used.
