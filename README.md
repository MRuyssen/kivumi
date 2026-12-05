# Kivumi (キヴミ)

A shared visual planner for two people: a personal space each, a shared household space, time blocks, reusable routines, reminders, a real alarm and a focus timer. English and Japanese. One React codebase for the web, Android and iPhone.

## Quick start

```bash
npm install
npm run dev     # http://localhost:5173
npm test
```

First time? Follow [docs/SETUP.md](docs/SETUP.md): repo, GitHub board, MCP server, skills.

## Docs

- [Spec](docs/SPEC.md): what Kivumi does and how it's built
- [Decisions](docs/decisions/): why it's built this way
- [Backlog](docs/backlog/): Phase 0 and Phase 1 features and stories
- [CLAUDE.md](CLAUDE.md): how Claude Code works in this repo

## Layout

```
src/
  core/        module contract, registry
  data/        Dexie database and repositories (Phase 0 onward)
  platform/    notifier, alarm, device adapters (web + native)
  features/    one folder per feature module
  modules.ts   the only file that imports features
tests/
  shared/      UI scenarios used by both web and mobile tests
  web/         Playwright (Chromium, WebKit, phone viewports)
  mobile/      Mobilewright on emulators, simulators and phones
scripts/       git hook checks, GitHub setup, skill switching
.claude/       skills for Claude Code (active and parked)
```

The repo is public on GitHub, but the code is unlicensed: no open-source licence is granted (see ADR-008). Third-party skills in `.claude/` keep their own MIT or Apache-2.0 licences.
