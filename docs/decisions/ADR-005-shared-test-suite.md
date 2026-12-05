# ADR-005: One shared UI test suite: Playwright on the web, Mobilewright on devices

## Status
Accepted

## Date
2026-12-05

## Context
Android and iOS behaviour is expected to be the main struggle, especially when shipping often. Maarten is a test automation specialist with deep Playwright experience. A Capacitor app's whole interface is one web view.

## Decision
- UI scenarios live in `tests/shared/` as functions taking `{ page, expect }`, using role, label and text locators only.
- `tests/web/` runs them with Playwright (Chromium, WebKit, phone viewports).
- `tests/mobile/` runs the same functions inside the app's web view with Mobilewright (Apache-2.0), pinned to 1.0.0, in its own package.
- Mobile-only checks (notification permission, background, reminders with the app closed) use Mobilewright's native `screen` and `device` fixtures.

## Alternatives Considered

### Appium / WebdriverIO
Mature, but a separate test codebase and server setup; no reuse of Playwright specs.

### Maestro
Simple flows, but YAML-based and weak on real iPhones; again no reuse.

## Consequences
- Shared scenarios can't use `page.route`, screenshots, dialogs, `addInitScript` or browser contexts; visual and mocked-network tests stay web-only.
- Web view automation needs debug builds; TestFlight builds get a manual checklist.
- Mobilewright reached 1.0 on 2 Dec 2026: upgrades are deliberate. Because shared scenarios only use standard Playwright calls, they keep running in Playwright if Mobilewright is ever dropped.
