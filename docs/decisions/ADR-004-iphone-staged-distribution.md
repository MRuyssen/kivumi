# ADR-004: Eri starts on the home-screen web app; TestFlight after the Phase 2 gate

## Status
Accepted

## Date
2026-12-05

## Context
Installing a native app on someone else's iPhone needs the Apple Developer Program (99 USD a year). Without it, an app signed with a free Apple ID expires after 7 days and has to be reinstalled from a Mac.

## Decision
- Stage A (free): Eri uses the web build, added to her home screen from Safari, while the app is in early development.
- Stage B: once both use Kivumi daily without sync or data problems (the gate after Phase 2), join the Apple Developer Program and distribute through TestFlight with Eri as an internal tester (no Beta App Review; builds last 90 days).

## Alternatives Considered

### Pay from day one
Money spent before the app is good enough for daily use.

### Free Apple ID signing
Reinstall from the Mac every 7 days; not workable for someone else's phone.

## Consequences
- In stage A, Eri gets no reminders with the app closed and no alarm.
- Push notifications to iPhone also need the paid program; they're a Phase 4 item.
