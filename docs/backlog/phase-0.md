# Phase 0 · Foundation

Gate: Kivumi runs in the browser and on Maarten's Android phone, in English and Japanese, with a local database and an empty DayFlow week.

The repo scaffold (Vite, React, Tailwind, module registry, hooks, CI, shared test layout) is already in place from the first commit.

## Feature: Project foundation

Fields: Module platform · Platform all · Phase 0 · Size M

Everything later work stands on: the board, the language layer, the database, the calendar library and the Android shell.

### Task: Set up the GitHub board, milestones and issue types

Fields: Module platform · Platform all · Phase 0 · Size S

- Run `scripts/github-setup.sh`.
- Do the manual steps it prints: Story issue type, Status options, board workflows, branch protection on `main` requiring `build`, no approvals.
- Done when the five milestones, the board fields and the Story type exist, and a test PR can't merge with a failing `build`.

### Story: Switch the app between English and Japanese

Fields: Module platform · Platform all · Phase 0 · Size M

As Maarten or Eri, I want the app in English or Japanese, so each of us reads it in the language we're most at home in.

```gherkin
Scenario: The app follows the device language on first start
  Given the device language is Japanese
  When I open Kivumi for the first time
  Then the module menu is shown in Japanese

Scenario: Change the language in settings
  Given the app is shown in English
  When I choose 日本語 in the language setting
  Then the module menu is shown in Japanese
  And the choice is kept after I reload the app

Scenario: Every text has both languages
  Given the English and Japanese message files
  Then both contain exactly the same keys
```

Notes: follow the `i18n-en-ja` skill. The key-parity check is a Vitest test. DayFlow's own labels use its Japanese locale.

### Task: Add the local database and the repository layer

Fields: Module sync · Platform all · Phase 0 · Size M

- Install Dexie (pinned). Create `src/data/db.ts` with the version 1 schema built from the registry's merged tables.
- Add a repository per table (start with `blocks`) so no component touches Dexie directly.
- Vitest tests with `fake-indexeddb` for create, read, update, delete.
- Follow the `dexie-data` skill. No Dexie Cloud yet (Phase 2).

### Task: Install DayFlow and render an empty week

Fields: Module calendar · Platform all · Phase 0 · Size S

- Install `@dayflow/core`, `@dayflow/react`, `@dayflow/plugin-drag`, `@dayflow/plugin-localization` at 3.8.1, exact versions.
- The calendar module shows DayFlow's week view with no events, following the app language.
- Follow the `dayflow-calendar` skill.

### Task: Add platform adapters for storage and notifications

Fields: Module platform · Platform all · Phase 0 · Size S

- Interfaces in `src/platform/` for the few things that differ between web and native (notifications, keeping the screen on, persistent storage request).
- Web implementations only for now; native ones arrive with Capacitor plugins in Phase 3.
- Features import the interface, never a Capacitor package.

### Task: Wrap the app for Android with Capacitor

Fields: Module platform · Platform Android · Phase 0 · Size M

- Add Capacitor (core, CLI, android) pinned; app id `app.kivumi`, name Kivumi.
- `npx cap add android`, build, and run on Maarten's phone; live reload documented in `docs/SETUP.md`.
- Done when the app opens on the phone and shows the empty week. This is the Phase 0 gate.
- Use the `capacitor-app-development` skill; enable the parked Capacitor skills if needed.

### Task: Publish the web build to GitHub Pages

Fields: Module platform · Platform web · Phase 0 · Size S

- Enable Pages with GitHub Actions as the source; `pages.yml` already builds with the right base path.
- On the free plan this needs a public repo; if the repo stays private, deploy elsewhere for free (for example Cloudflare Pages) and note it in an ADR.
- Done when the site opens on Eri's iPhone in Safari and can be added to the home screen.
