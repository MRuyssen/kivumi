# Kivumi (キヴミ)

A shared visual planner for Maarten and Eri: personal spaces, a household space, time blocks, routines, reminders, a real alarm and a focus timer. One React codebase runs on the web, on Android and on iPhone (Capacitor).

Test stage: 1

The line above is read by Claude before every merge and by CI to pick its jobs. Only Maarten changes it (see Testing).

## Where things are

| What | Where |
| --- | --- |
| Product spec | `docs/SPEC.md` |
| Decisions (ADRs) | `docs/decisions/` |
| Starting backlog | `docs/backlog/` |
| One-time setup (GitHub, MCP, phones) | `docs/SETUP.md` |
| Skills: active / parked / sources | `.claude/skills/`, `.claude/skills-parked/`, `.claude/SKILLS.lock.md` |

## Commands

```bash
npm run dev          # Vite dev server on http://localhost:5173
npm test             # Vitest unit tests (also run by the pre-commit hook)
npm run typecheck    # TypeScript
npm run build        # production build to dist/
npm run e2e          # Playwright web specs (tests/web), from test stage 3
scripts/skills.sh list | enable <name> | disable <name>
```

## Stack

React 19, TypeScript 7, Vite 8, Tailwind CSS 4, Vitest 5, Playwright 1.65, lefthook. Coming per phase: DayFlow calendar, Dexie + Dexie Cloud, Capacitor, Mobilewright (pinned 1.0.0, in `tests/mobile/`). All versions are pinned exactly; upgrade on purpose, one dependency per PR.

App id (Capacitor `appId`, Android package, iOS bundle id): `app.kivumi`.

## Architecture

Follow the `planner-modules` skill. In short:

- Features live in `src/features/<id>/` and export one `KivumiModule` (`src/core/module.ts`).
- `src/modules.ts` is the only file that imports features. `src/core/` never imports a feature, and features never import each other.
- Data goes through repositories in `src/data/` (`dexie-data` skill); native capabilities through adapters in `src/platform/`.
- Every visible string goes through translation keys, English and Japanese together (`i18n-en-ja` skill).

## Rules

- **Free to run.** No paid services or APIs. Dexie Cloud's free edition and the Apple Developer Program (from Phase 3) are the only accepted exceptions.
- **Licences.** New dependencies must be MIT, Apache-2.0, BSD or ISC. No GPL, AGPL or unlicensed packages. Check before installing and say which licence in the PR.
- **Keep it readable.** Maarten reviews code written fast: small modules, plain functions, names that say what things do, no clever abstractions without a reason in the PR.
- **Accessibility doubles as testability.** Use real buttons, labels and headings; tests locate UI by role, label and text.

## Workflow

Follow the `kivumi-github-workflow` skill for issues, branches, commits, PRs and merging. Claude works autonomously: it creates issues, moves the board, opens and merges PRs once the merge checklist passes. When picking up a story, its acceptance criteria are the design; don't start a brainstorming session unless Maarten asks for one.

Ask Maarten before:

- choosing a test approach the project doesn't use yet, or changing the test stage;
- adding a paid service, a non-permissive licence, or a new top-level dependency category (state management, router, UI kit);
- anything hard to undo: deleting issues, force-pushing, rewriting `main`, changing repo settings.

## Testing

Maarten is a tester and decides the test approach. The stages:

| Stage | Gate before merge |
| --- | --- |
| 1 | Vitest green locally (pre-commit hook) |
| 2 | + Vitest green in CI |
| 3 | + a feature spec per Gherkin scenario, written test-first, green in CI |
| 4 | + contract tests where Maarten marks them as needed |

- Unit tests sit next to the code (`*.test.ts(x)`), Vitest with jsdom.
- UI scenarios live in `tests/shared/` as functions taking `{ page, expect }`, using only role, label and text locators. `tests/web/` runs them in Playwright; `tests/mobile/` runs the same functions inside the app's web view with Mobilewright.
- Never in shared scenarios: `page.route`, screenshots, dialogs, `addInitScript`, browser contexts (they don't exist in an app's web view).
- Never bypass the hooks with `--no-verify`.

## Skills

22 skills are active, 14 are parked until their phase (`.claude/skills-parked/README.md`). Enable parked ones with `scripts/skills.sh enable <name>` when their phase starts, and park skills that keep triggering where they don't help.
