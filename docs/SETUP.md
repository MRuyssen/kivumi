# Setting up Kivumi

One-time steps to go from this folder to a GitHub repo that Claude Code can work in on its own.

## 1. Prerequisites

- Node.js 22.12 or newer (`.nvmrc` says 22)
- git and the GitHub CLI, version 2.94 or newer (`gh --version`)
- Claude Code
- Later: Android Studio (Phase 0, Android app), Xcode on a Mac (iPhone)

## 2. Local repo and first commit

```bash
cd kivumi
git init -b main
npm install                 # also installs the git hooks (lefthook)
npm test && npm run build   # should be green
git add -A
git commit -m "chore: initial scaffold"
```

The pre-commit hook runs the unit tests; the commit-msg hook checks the Conventional Commits format.

## 3. GitHub repo, board and milestones

```bash
gh auth login
gh auth refresh -s project
gh repo create kivumi --public --source . --push
scripts/github-setup.sh <your-login>/kivumi
```

The repo is public (ADR-008): on a free GitHub plan that is what makes branch protection and Pages available. Never commit secrets; `.env` and `.mcp.json` are git-ignored.

The script creates the five phase milestones and the "Kivumi" Projects board with the Phase, Module, Platform and Size fields. Then, in the GitHub web UI:

1. **Issue types:** your account settings, Planning, Issue types: add **Story**. Feature, Task and Bug exist already. The issue forms in `.github/ISSUE_TEMPLATE/` set the type automatically.
2. **Status options** on the board: Backlog, Ready, In progress, In review, Done.
3. **Board workflows:** turn on auto-add for this repo, "Item closed" to Done, "Pull request merged" to Done, new items to Backlog.
4. **Branch protection** on `main`: require a pull request and the `build` check. Don't require approvals; Claude merges its own PRs when the merge checklist passes.
5. **Pages** (for Eri's home-screen app in stage A): Settings, Pages, source "GitHub Actions".

## 4. GitHub MCP server for Claude Code (recommended)

The `issue-authoring`, `project-planning` and `pull-request-authoring` skills are written for the GitHub MCP server's tools. Create a fine-grained personal access token for the repo (issues, pull requests, contents, projects), then in a terminal:

```bash
claude mcp add-json github '{"type":"http","url":"https://api.githubcopilot.com/mcp","headers":{"Authorization":"Bearer YOUR_GITHUB_PAT"}}'
```

Keep the token out of the repo (`.mcp.json` and `.env` are git-ignored). Other ways to run it (Docker, a local binary) are in GitHub's [install guide for Claude](https://github.com/github/github-mcp-server/blob/main/docs/installation-guides/install-claude.md). Without the MCP server, Claude does the same steps through `gh`.

## 5. Skills

`.claude/skills/` holds the 22 active skills; `.claude/skills-parked/` holds 14 that wait for their phase. Sources, commits and licences are in `.claude/SKILLS.lock.md`.

If you also saved `kivumi-github-workflow` to your Claude account, remove that copy so it isn't listed twice; the repo version is the one to keep up to date.

## 6. First session in Claude Code

Open the folder in Claude Code and ask, for example:

> Create the Phase 0 and Phase 1 issues from docs/backlog/, with their milestones and board fields.

Then:

> Pick up the next story.

## 7. Raising the test stage

Edit the `Test stage:` line in `CLAUDE.md` in a `chore` or `docs` commit. CI picks it up on the next run: stage 2 adds unit tests in CI, stage 3 adds the Playwright web specs. Add stage 2's `unit` check to branch protection when you raise it.

## 8. Phones

- **Android:** the Capacitor project is in `android/` (app id `app.kivumi`, Capacitor 8). Needs Android Studio, JDK 21 and the Android SDK.
  - Once on the phone: Settings, About phone, tap "Build number" seven times; then Developer options, turn on **USB debugging**. Connect it by USB and accept the prompt; `adb devices` lists it.
  - Install the current build: `npm run android:sync`, then `npx cap run android` and pick the phone (or `npx cap open android` and press Run in Android Studio).
  - Daily development with live reload: start `npx vite --host 0.0.0.0`, then `npx cap run android --live-reload --host <laptop IP> --port 5173`. Laptop and phone must be on the same Wi-Fi. Web changes then show on the phone at once; run `npm run android:sync` again after native changes or new plugins.
- **Eri, stage A:** the Pages build, added to her iPhone home screen from Safari.
- **Eri, stage B (after the Phase 2 gate):** Apple Developer Program, TestFlight with Eri as an internal tester.
- **Mobile tests:** `tests/mobile/README.md`, once the native projects exist.
