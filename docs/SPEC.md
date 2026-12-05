# Kivumi (キヴミ) Visual Planning App — Spec v0.1

5 Dec 2026 · Maarten Ruyssen

> Snapshot of the living spec doc on 5 Dec 2026. From here on this file is the version Claude Code reads: change it in a `docs` commit when a decision changes.

## Overview and goals

Kivumi (キヴミ) is a shared planner for Maarten and Eri: one app on Android, iPhone and the web, with a personal space each, a shared household space, time blocks, routines, reminders, a real alarm and a focus timer.

Guiding principles:

- **Free to run.** No paid servers. The only planned cost is the Apple Developer Program (99 USD a year), once the iPhone app is in daily use.
- **Local-first.** Everything works offline and syncs when a connection is back.
- **One codebase.** A React web app, wrapped with Capacitor for Android and iOS.
- **Modular.** Each feature is a module that can be added or removed without breaking the rest.
- **Bilingual.** The interface is in English and Japanese.

Out of scope for the first version: importing external calendars (Google, Outlook, iCloud) and the Kanban board, which comes in a later phase. Branding beyond the name is built out along the way.

## Users, spaces and sharing

Each person has a personal space, both share a household space, and every space shows as its own colour-coded calendar that can be switched on or off.

| Space | Owner | Who sees it | Who edits it |
| --- | --- | --- | --- |
| Maarten (personal) | Maarten | Maarten; Eri when shared | Maarten |
| Eri (personal) | Eri | Eri; Maarten when shared | Eri |
| Household | Both | Both | Both |

- **Users.** Maarten on Android, Eri on iPhone, both also in a browser.
- **Sharing a personal space** works like sharing a calendar in Teams: the other person sees your agenda, view only.
- **Full details by default.** A shared block shows its title, time and content.
- **Private toggle per block.** A private block shows to the other person as Busy, with its time only.
- **Switching.** One tap shows the household space alone; personal and household calendars can also be overlaid, each in its own colour.
- **Assignment.** Household blocks are assigned to Maarten, Eri or both.

## Views in v1

Four switchable calendar views plus a detail panel, all built on DayFlow; the Kanban board is a later module.

| View | Shows | Notes |
| --- | --- | --- |
| Day timeline | Blocks on a vertical timeline with the current-time line; each block shows title, progress and its first items | Main working view on the phone |
| Week | Seven days side by side | Drag to move or resize blocks |
| Month | Titles and colours only | Overview; no room for block content |
| Agenda list | Upcoming blocks in time order | Quick scan of what's next |
| Detail panel | Everything in one block: sections, items, notes, reminders | Opens from any view |

- Switching between views works like Teams: one control, the same data.
- DayFlow already provides day, week, month, year and agenda views, drag-and-drop, mobile layouts, multiple colour-coded calendars with show/hide and read-only flags, and a Japanese translation.
- **Kanban board (later phase):** a separate module wrapping DayFlow's board plugin, with a custom date-range filter (any range: this week, next 10 days, a month).

## Blocks and routines

Everything on the timeline is a block; a routine is a reusable template that creates blocks you can keep adding to.

- **Block.** Title, start, end, space, assignee(s), private flag, reminder settings and content sections (checklists, lists, notes).
- **Task with duration.** A block with an estimated duration but no time yet. It waits in an inbox until you drag it onto the timeline.
- **Routine template.** The reusable header: name, icon, colour, default duration, space, default sections, default reminders and an optional repeat rule.
- **Block from a template.** Copies the header, then has its own content. Either person can add items, such as what you'll cook. Editing a block never changes its template, unless you choose "save as template".
- **Recurring blocks.** Daily, chosen weekdays, weekly, or every N days or weeks; edit one occurrence or all following ones.

Starting templates:

| Space | Template | Example sections |
| --- | --- | --- |
| Household | Shower | none |
| Household | Laundry | Loads, notes |
| Household | Cooking | Menu, to buy, notes |
| Household | Shopping | Shopping list |
| Work | Mail and admin | Checklist |
| Work | Development time | Goal, notes |
| Work | Study time | Topic, notes |
| Fun | Trip | Timeline, reservations, to do |
| Fun | Restaurant | Timeline, reservation, meetup place |

How much of a block each view shows:

| View | Shown |
| --- | --- |
| Month | Title and colour |
| Week | Title and time |
| Day | Title, time, progress (for example 3/5) and the first items |
| Detail panel | Everything |

Later idea: items in Cooking's "to buy" section flow into the next Shopping block.

## Clock, reminders, alarm and focus timer

Reminders and the alarm only fire with the app closed in the native Android and iPhone apps; the browser version alerts only while it is open.

- **On-screen clock.** A large clock plus a full-screen 24-hour day dial that shows the day's blocks as a ring. Adjustable time zones in it (so we can set Belgian time and Japan time, but don't limit it to that); it should be easily imported functionality, and needs to be MIT or open source.
- **Reminders per block.** 5, 10, 15, 30 or 60 minutes before, at the start, or at the end. Default recipient is the assignee; a "remind both" toggle adds the other person.
- **Real alarm.** Rings like the phone's Clock app, also on silent. Needs native code on each platform.
- **Focus timer.** A countdown tied to the current block, with an alert when it ends.

| Feature | Browser / home-screen app | Android app | iPhone app (TestFlight) |
| --- | --- | --- | --- |
| Alerts while the app is open | Yes | Yes | Yes |
| Reminders with the app closed | No | Yes, local notifications | Yes, local notifications |
| Real alarm | No | Yes, native module | Yes, native module |
| Focus timer end alert with app closed | No | Yes | Yes |

Rules for the reminder engine:

- Each device schedules its own local notifications from the data it has synced.
- iOS keeps only the 64 soonest pending notifications per app, so the engine schedules a rolling window of upcoming reminders.
- On Android, a user can switch off exact timing in the app settings; the app checks this and warns.
- A reminder that the other person adds for you is armed once your device has synced. The app syncs on open and on resume, plus background sync on Android.
- The iOS real alarm is planned on Apple's AlarmKit (iOS 26 and later); confirm this at the start of Phase 3.

## Sync, accounts and device linking

Sync runs on Dexie Cloud's free edition: the same Dexie database each device keeps locally, synced through Dexie's hosted service.

- **Free edition:** 3 production users, unlimited devices, 100 MB of storage, no expiry ([Dexie Cloud pricing](https://dexie.org/cloud/pricing)). Two users fit with one seat to spare.
- **Spaces map to Dexie Cloud realms**, its unit of shared access with roles: one realm per personal space, one for the household.
- **Downside:** the sync server is not open source, so the app depends on one vendor. Mitigation: JSON export/import, and all data access behind one repository interface so the sync service can be swapped.
- **Data safety:** a phone can clear a web view's local storage when space runs low; the cloud copy restores it. Only changes not yet synced are at risk.

Alternatives considered:

| Service | Free tier | Verdict |
| --- | --- | --- |
| [InstantDB](https://www.instantdb.com/pricing) | New cloud signups closed; hosted apps shut down on 31 Aug 2027 | Out: self-hosting only from then on |
| [Firebase Spark](https://firebase.google.com/pricing) | Firestore 1 GiB, 20K writes and 50K reads per day | Mature, but Cloud Functions need the paid Blaze plan |
| [Supabase Free](https://supabase.com/pricing) | Paused after 1 week of inactivity | Rejected: a holiday stops sync |

Joining the household with a QR code:

1. Maarten creates the household space; the app shows a QR code carrying the invite.
2. Eri scans it on her phone.
3. She signs in once with the one-time code Dexie Cloud emails her (no password).
4. Her device joins the household realm and syncs.

A new device for an existing user: sign in with the emailed code; personal and household spaces sync automatically.

Two databases: a **development** database for builds in progress and a **production** database for the real household data, so an experiment never touches the shared planner.

## Platforms and distribution

One build feeds three platforms; the only paid step is Apple's 99 USD a year, taken once both of you use the app daily.

| Platform | Built with | Reaches the device via | Cost |
| --- | --- | --- | --- |
| Browser / Mac | Vite production build | Free static hosting (GitHub Pages or Cloudflare Pages) | Free |
| Android (Maarten) | Capacitor Android project | Android Studio over USB or Wi-Fi; live reload while developing | Free |
| iPhone, stage A (Eri) | The same web build, added to the home screen | Safari, Add to Home Screen; updates when reopened | Free |
| iPhone, stage B (Eri) | Capacitor iOS project, Xcode on the Mac | TestFlight, Eri as internal tester | [99 USD a year](https://developer.apple.com/support/compare-memberships) |

TestFlight for stage B:

- Eri is added to the App Store Connect team with a role, which makes her an internal tester.
- Internal testing needs no Beta App Review, and builds stay installable for 90 days ([TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/overview-of-testflight/)).
- External testers would need Apple's review of the first build; not needed here.

Gate to stage B: both use the app daily without sync or data problems.

## Architecture and modules

![Architecture: feature modules register into a small core; only adapters touch the phone](images/architecture.png)

Features register into the core through one list, and the core reaches data and the phone only through adapters, so removing a feature never breaks the rest.

Stack: React and TypeScript on Vite, Tailwind CSS, DayFlow for the calendar, Dexie with Dexie Cloud for data and sync, Capacitor for Android and iOS, Vitest, Playwright and Mobilewright for tests.

- **Module contract.** Each feature exports one object: its id, views, menu items, settings and database tables. `src/modules.ts` is the only place features are named.
- **Removing a module** means deleting its folder and its line in `src/modules.ts`; its tables stay in the database, unused.
- **Platform adapters.** Notifier, alarm and device services each have a web and a native implementation, chosen at startup by whether the app runs inside Capacitor.

```
src/
  core/        module contract, registry, domain types, language, theme
  data/        Dexie schema, sync, repositories
  platform/    notifier, alarm, device (web + native)
  features/
    calendar/  DayFlow views, spaces as calendars
    routines/  templates, block content, inbox
    reminders/ scheduling engine
    clock/     clock and day dial
    focus/     focus timer
    board/     later: Kanban + date-range filter
  modules.ts   composition root: the only file that imports features
```

## Data model

Seven core entities, all stored in Dexie and synced per space; times are stored in UTC with a time zone so each person sees their own local time.

| Entity | Key fields | Notes |
| --- | --- | --- |
| User | id, name, language (en / ja), time zone | Language and time zone per user |
| Space | id, type (personal / household), owner, colour, shared with | Maps to one Dexie Cloud realm and one DayFlow calendar |
| Block | id, space, title, start, end, estimated duration, assignees, private, template, repeat rule, reminder rules, remind both | No start and end = inbox task |
| Section | id, block, kind (checklist / list / notes), title, order | Content inside a block |
| Item | id, section, text, done, added by, order | Either person can add items |
| Routine template | id, space, name, icon, colour, default duration, default sections, default reminder rules, repeat rule | Creates blocks |
| Reminder rule | offset in minutes, anchor (start / end), recipients | Stored on blocks and templates |

Device-only settings (not synced): notification permission state, theme, last-viewed date and view.

Focus sessions (block, start, planned minutes, end) are stored locally in Phase 1 and synced only if statistics are added later.

## Development workflow and testing

Build in the browser and on Maarten's Android phone every day; ship to Eri's iPhone once a week.

**Daily**

- Browser: the Vite dev server reloads on every save; mobile layouts are checked with device emulation.
- Android phone: Capacitor live reload loads the app from the laptop, so changes appear without reinstalling:

```
npx cap run android --live-reload --host <laptop IP> --port 5173
```

- Notifications and alarms are tested on the real phone, which Maarten also uses as his actual planner.

**Weekly**

- Stage A: deploy the web build to static hosting; Eri's home-screen app updates on reopen. Check iOS-specific issues in the iOS Simulator on the Mac (free, no signing).
- Stage B: archive in Xcode, upload, and the build appears in TestFlight for Eri.

| Layer | Tool | Covers |
| --- | --- | --- |
| Unit | Vitest | Repeat rules, reminder scheduling, sharing and private rules, module registry |
| End-to-end, web | Playwright (Chromium, WebKit, mobile viewports) | Blocks, routines, switching spaces and views, English and Japanese |
| Mobile, in the app | Mobilewright (@mobilewright/test) on the Android emulator, iOS Simulator and both phones, debug builds | The same Playwright specs, run inside the app's web view with real touch and typing |
| Sync | Playwright with two browser contexts as two users, against the development database | Sharing, private shown as Busy, concurrent edits |
| Mobile, native | Mobilewright native screen and device API; manual checklist for the real alarm and TestFlight builds | Notification permission, reminders with the app closed, alarm |

CI on GitHub Actions follows the test stage in `CLAUDE.md` (see Work tracking).

### One test suite for web and mobile

Mobilewright 1.0 (Apache-2.0, released 2 Dec 2026) runs Playwright's own engine inside an app's web view and returns objects that implement Playwright's Page and Locator interfaces, so a spec written for Playwright runs unchanged on a phone. A Capacitor app is one web view, so almost every UI test can be shared.

- **Shared specs** take a Playwright `Page` and use role, label and text locators only. They run in the Playwright projects (Chromium, WebKit) and, through `screen.getByWebView().page()`, on Android and iOS.
- **Page objects** per module (calendar, routines, reminders) live in `tests/shared/`. Locating by role and label also forces proper accessible labels in the app.
- **Not available inside a web view**, so kept out of shared specs: network interception (`page.route`), screenshots and visual snapshots, dialogs, `addInitScript` and browser contexts. Visual and mocked-network tests stay web-only; sync tests use the development database instead of mocks.
- **Real touch.** `tap()` and `pressSequentially()` go through the device, so mobile runs catch touch and keyboard problems that `click()` and `fill()` in a desktop browser hide.
- **Mobile-only specs** use Mobilewright's native `screen` and `device` fixtures: the notification permission prompt, the app in the background, reminders arriving with the app closed.
- **Debug builds only.** Web view automation needs a debuggable Android build and an iOS development build (`get-task-allow`). TestFlight builds can't be driven, so they get the manual checklist.
- **Where it runs.** Android emulator in CI (Mobilewright documents running it in Docker); iOS Simulator and both real phones on the Mac before each weekly TestFlight build. A real iPhone needs Mobilewright's device agent installed with a development provisioning profile. Mobilewright's paid device cloud is not needed.

```
tests/
  shared/   page objects + scenarios that take { page, expect }
  web/      Playwright projects: Chromium, WebKit, mobile viewports
  mobile/   Mobilewright: shared scenarios in the web view + native-only specs
```

## Work tracking on GitHub

All work lives in GitHub Issues on one GitHub Projects board: features split into stories, stories into tasks, and every pull request closes the issue it delivers.

| Level | GitHub form | Example |
| --- | --- | --- |
| Feature | Issue of type Feature, parent of its stories | Routines |
| Story | [Sub-issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues) of type Story, with Gherkin acceptance criteria | Both of us can add items to a Cooking block |
| Task | Sub-issue of type Task, or a checklist inside the story | Dexie table for block sections |
| Bug | Issue of type Bug, linked to its story | A reminder fires twice after sync |

Issue types are set once under Planning in the GitHub account settings: Feature, Task and Bug exist by default; Story is added as a custom type.

| Board field | Values |
| --- | --- |
| Status | Backlog, Ready, In progress, In review, Done |
| Phase | 0 to 4, matching the roadmap; each phase is also a GitHub milestone |
| Module | calendar, routines, reminders, clock, focus, sync, platform, board |
| Platform | web, Android, iOS, all |
| Size | S, M, L; an L story is split before work starts |

- **One branch and one pull request per story or task.** The PR description says `Closes #<issue>`, which links them and closes the issue on merge.
- **Board automation** with Projects' built-in workflows: new issues land in Backlog, closed issues and merged PRs move to Done.
- **Acceptance criteria are Gherkin scenarios.** Each scenario maps to one shared Playwright/Mobilewright spec that names the issue number, so every test traces back to a story.
- **Issue forms** in `.github/ISSUE_TEMPLATE/` for Feature, Story, Task and Bug keep the format the same whether a person or Claude writes the issue.
- **Claude Code** reads and writes issues, sub-issues and the board through the `gh` CLI or GitHub's MCP server.

Conventions, as written in the `kivumi-github-workflow` skill:

- **Branches:** `<type>/<issue>-<slug>`, for example `story/42-cooking-items` or `bug/57-double-reminder`.
- **Commits:** Conventional Commits on every commit, scoped to the module, for example `feat(routines): let both users add items to a cooking block (#42)`. PRs merge with a merge commit, so these stay in the history.
- **Pre-commit:** a hook runs the Vitest unit tests on every commit; only green commits land.
- **Autonomy:** Claude creates issues, updates the board, opens and merges PRs on its own, merging only when CI is green and the current test stage's gate is met. Maarten decides the test approach.
- **Test stages** (set by Maarten in `CLAUDE.md`): 1, Vitest locally; 2, plus Vitest in CI; 3, plus a spec file per Gherkin scenario, written test-first; 4, plus contract tests where needed.
- **Who files issues:** Maarten and Claude for now; other contributors later.

## Claude Code skills

36 skills ship in `.claude/`: 31 open-source skills checked in their repos on 5 Dec 2026, plus Kivumi's own five. 22 are active; 14 are parked in `.claude/skills-parked/` until their phase, so they don't compete for attention early. Sources, commits and licences: `.claude/SKILLS.lock.md`.

| Area | Skills | Source | Licence | Status |
| --- | --- | --- | --- | --- |
| Process | writing-plans, executing-plans, test-driven-development, systematic-debugging, verification-before-completion | [obra/superpowers](https://github.com/obra/superpowers) | MIT | Active |
| Process | brainstorming | obra/superpowers | MIT | Parked |
| Specs and repo hygiene | documentation-and-adrs, git-workflow-and-versioning, ci-cd-and-automation | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | MIT | Active |
| Specs | spec-driven-development | addyosmani/agent-skills | MIT | Parked |
| Frontend and UI | frontend-design | [anthropics/skills](https://github.com/anthropics/skills) | Apache-2.0 | Active |
| Frontend and UI | web-design-guidelines, react-best-practices | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | MIT (stated in README) | Active |
| Testing | playwright-cli | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | Apache-2.0 | Active |
| Testing | mobilewright-write-tests, mobilewright-cli | [mobile-next/mobilewright](https://github.com/mobile-next/mobilewright) | Apache-2.0 | Parked |
| Work tracking | issue-authoring, project-planning, pull-request-authoring | [github/github-mcp-server](https://github.com/github/github-mcp-server) | MIT | Active |
| Work tracking | issue-decomposition | [britt/claude-code-skills](https://github.com/britt/claude-code-skills) | MIT | Active |
| Mobile | capacitor-app-development | [capawesome-team/skills](https://github.com/capawesome-team/skills) | MIT | Active |
| Mobile | capacitor-react, capacitor-plugins | capawesome-team/skills | MIT | Parked |
| Mobile | tailwind-capacitor, safe-area-handling, capacitor-native-feel, capacitor-keyboard, debugging-capacitor, capacitor-testing, capacitor-app-store | [Cap-go/capgo-skills](https://github.com/Cap-go/capgo-skills) | MIT | Parked |
| Skill authoring | skill-creator | anthropics/skills | Apache-2.0 | Parked |
| Kivumi | kivumi-github-workflow, planner-modules, dayflow-calendar, dexie-data, i18n-en-ja | this repo | unlicensed | Active |

Rules:

- One skill per job. Left out on purpose because they overlap: addyosmani's planning, TDD and debugging skills (superpowers covers them), Anthropic's webapp-testing (playwright-cli covers it), ui-ux-pro-max (frontend-design covers it).
- Capgo and Capawesome both sell paid cloud services; ignore their skills' suggestions to use them.
- Read a skill before enabling it: skills can include scripts that run on your machine.

## Phases and roadmap

![Roadmap: five phases, each closed by a gate](images/roadmap.png)

Five phases, each closed by a gate you can check on your own phones; the Apple membership is bought at the gate after Phase 2. No dates are set yet.

| Phase | Contents | Gate to the next phase |
| --- | --- | --- |
| 0 · Foundation | Repo, Vite + React + Tailwind + DayFlow, module registry, English and Japanese, local Dexie database | It runs in the browser and on Maarten's Android phone |
| 1 · Core planner, one person, local | Day, week, month and agenda views; blocks, inbox tasks, routine templates, recurring blocks; on-screen clock and day dial; in-app focus timer | Maarten plans his own days with it on web and Android |
| 2 · Shared planner | Dexie Cloud sync, personal and household spaces, private blocks shown as Busy, QR join; Eri uses the home-screen web app | Both use it daily without sync or data problems, then join Apple's developer program |
| 3 · Native reminders and alarm | Local notifications, per-block reminders with remind-both, focus timer alerts; real alarm through native modules; Eri moves to TestFlight | Reminders fire reliably on both phones |
| 4 · Extensions | Kanban module with a custom date-range filter; push nudges for shared changes | — |

## Open questions and risks

The biggest risk is depending on one hosted sync service; the biggest open choice is when to pay for Apple's program.

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Dexie Cloud changes or ends its free edition | Sync stops | JSON export/import; data behind one interface so the sync service can be swapped. InstantDB's hosted service closing in 2027 shows this happens |
| Eri's home-screen app can't remind her with the app closed | Missed reminders in stage A | Move to TestFlight once the gate is met |
| Reminders added by the other person arrive only after sync | A late reminder | Sync on open and resume; push nudges later (free on Android, paid program on iPhone) |
| iOS keeps only 64 pending notifications | Far-future reminders not scheduled | Rolling window, refreshed on every sync |
| Android user can switch off exact timing | Reminders late | Check the setting and warn |
| iOS real alarm depends on AlarmKit (iOS 26 and later) | No real alarm on older iOS | Confirm in Phase 3; fall back to a notification with sound |
| Devices in different time zones | Wrong times shown | Store UTC plus zone; test with two zones in Playwright |
| DayFlow is a young library (v3.8, active) | Breaking changes | Pin versions; upgrade on purpose |
| Mobilewright 1.0 is days old (released 2 Dec 2026) | API changes or bugs in mobile runs | Pin the version; shared specs use standard Playwright calls only, so they keep running in Playwright if Mobilewright is dropped |

Open questions:

- [ ] Can Eri edit blocks in Maarten's shared personal space, or view only? (Current spec: view only.)
- [ ] How long both of you use stage A before paying for Apple's program
- [ ] Final section layout for each starting template

## Dependencies and licences

Every library is MIT or Apache-2.0, so the app's own code can stay unlicensed (the repo is public, ADR-008, but no licence is granted); the shipped app only needs an "open-source licences" screen listing their notices.

| Dependency | Used for | Licence or cost |
| --- | --- | --- |
| [DayFlow calendar](https://github.com/dayflow-js/calendar) (@dayflow/react, core, plugin-drag, plugin-localization; later plugin-board) | Views, drag-and-drop, Japanese locale, Kanban later | MIT |
| [Dexie.js](https://github.com/dexie/Dexie.js) | Local database | Apache-2.0 |
| [Dexie Cloud](https://dexie.org/cloud/pricing) | Sync, sign-in, realms | Hosted service, free edition (3 users, 100 MB) |
| [Capacitor](https://github.com/ionic-team/capacitor) | Android and iOS apps | MIT |
| [@capacitor/local-notifications](https://capacitorjs.com/docs/apis/local-notifications) | Reminders with the app closed | MIT |
| React, Vite, Tailwind CSS, Vitest | App, build, styling, unit tests | MIT |
| Playwright | End-to-end tests | Apache-2.0 |
| [Mobilewright](https://github.com/mobile-next/mobilewright) (mobilewright, @mobilewright/test) | Playwright specs on Android and iOS, native checks | Apache-2.0 |
| lefthook | Git hooks | MIT |
| [Apple Developer Program](https://developer.apple.com/support/compare-memberships) | TestFlight for Eri | 99 USD a year, stage B only |

DayFlow is installed from npm, not forked or copied, so updates arrive through normal upgrades. Rewriting it later only makes sense if the app outgrows it, not to drop its licence notice. This is the usual reading of MIT, not legal advice.
