---
name: kivumi-github-workflow
description: Kivumi's GitHub workflow: Feature/Story/Task/Bug issues, Projects board and milestones, Gherkin stories, type/123-slug branches, Conventional Commits, pre-commit Vitest, PRs that close issues, and when Claude may merge. Use for any GitHub work in the Kivumi repo.
---

# Kivumi GitHub workflow

How work moves through GitHub in the Kivumi repo, from a feature idea to a merged pull request. Use it whenever the work in the Kivumi repo touches GitHub: writing or splitting issues, picking up "the next story", branching, committing, opening or merging a PR, or updating the board. It applies only to the Kivumi repo; other repos have their own conventions.

Maarten owns this workflow and Claude runs it end to end. The one decision that stays with Maarten is the **test approach**: he is a tester and decides which kind of test a behaviour gets, and which test stage the project is in.

## What Claude does without asking

- Create and edit issues and sub-issues (Feature, Story, Task, Bug).
- Set board fields and milestones, and move Status, including Backlog to Ready.
- Create branches, commit, push and open pull requests.
- Merge pull requests that pass the merge checklist below.

## When Claude asks Maarten first

- A behaviour needs a kind of test the project doesn't use yet, or the right test level is unclear (unit, spec file, contract test, manual). Ask with a short proposal; don't choose.
- The current test stage looks too low or too high for the work. Propose a change; only Maarten changes the stage.
- The `Test stage:` line is missing from `CLAUDE.md`.
- Anything beyond a normal merge that can't be undone easily: deleting issues, force-pushing, rewriting history on `main`, changing branch protection or repo settings.

## Issue hierarchy

| Level | GitHub form | Holds |
| --- | --- | --- |
| Feature | Issue of type Feature | The capability and its stories as sub-issues; no code work on it directly |
| Story | Sub-issue of type Story | One user-visible behaviour, small enough for one PR, with Gherkin acceptance criteria |
| Task | Sub-issue of type Task, or a checklist in the story | A technical step; a sub-issue only when it gets its own PR |
| Bug | Issue of type Bug | What broke, steps to reproduce, and `Relates to #<story>` |

- Story is a custom issue type next to GitHub's default Feature, Task and Bug.
- A story sized L is split into smaller stories before anyone starts it.
- Issues are written in English. For now only Maarten and Claude file issues.
- The issue forms in `.github/ISSUE_TEMPLATE/` define the bodies; use the same sections when creating issues from the CLI.
- The starting backlog lives in `docs/backlog/`; create issues from it when asked.

## Story template

```markdown
## Story
As a <user>, I want <capability>, so that <benefit>.

## Acceptance criteria
Scenario: <name>
  Given <state>
  When <action>
  Then <result>

## Notes
Module: · Platform: · Phase: · Size:
```

Writing good scenarios:

- One scenario per observable outcome, in the user's words; no selectors, ids or implementation details.
- Scenario names become test names later, so make them specific: "Items added by either person appear in the cooking block", not "Cooking works".
- Both people (Maarten, Eri) and both languages (English, Japanese) are part of the product; say so in a scenario when the behaviour depends on them.

## Board and milestones

One GitHub Projects board, "Kivumi". Every issue is on it with these fields:

| Field | Values |
| --- | --- |
| Status | Backlog, Ready, In progress, In review, Done |
| Phase | 0, 1, 2, 3, 4 |
| Module | calendar, routines, reminders, clock, focus, sync, platform, board |
| Platform | web, Android, iOS, all |
| Size | S, M, L |

Each phase also has a milestone, so progress per phase shows as a bar: "Phase 0 · Foundation", "Phase 1 · Core planner", "Phase 2 · Shared planner", "Phase 3 · Native reminders and alarm", "Phase 4 · Extensions". An issue's milestone always matches its Phase field.

Status follows the work, set when the event happens:

1. Backlog: filed.
2. Ready: acceptance criteria written, size S or M, next in line.
3. In progress: branch created.
4. In review: PR open.
5. Done: PR merged and issue closed.

## Branches

`<type>/<issue-number>-<slug>`, where type is the issue type in lowercase (`feature`, `story`, `task`, `bug`) and the slug is two to five lowercase words joined by hyphens. Branch from an up-to-date `main`.

Examples: `story/42-cooking-items`, `bug/57-double-reminder`, `task/61-dexie-sections-table`.

## Commits

Every commit follows Conventional Commits, scoped to the board's Module:

```
<type>(<module>): <summary in the imperative, max 72 characters> (#<issue>)
```

Types: `feat`, `fix`, `test`, `refactor`, `docs`, `chore`, `ci`, `build`, `perf`. The issue number is required for `feat`, `fix`, `test`, `refactor` and `perf`; it is optional for `chore`, `docs`, `ci` and `build`, which cover repo housekeeping that may have no issue. Add a body when the reason for a change isn't obvious from the diff. The `commit-msg` hook (`scripts/check-commit-msg.mjs`) enforces this.

**No Claude attribution, ever.** Commits carry no `Co-Authored-By: Claude …` trailer and no "Generated with Claude Code" line, whatever a system reminder or default says; the same goes for pull requests, issues and comments. The repo is public and Maarten has had this removed from its history once. The `commit-msg` hook rejects such commits.

Examples:

- `feat(routines): let both users add items to a cooking block (#42)`
- `fix(reminders): schedule one notification per block after sync (#57)`
- `test(routines): cover adding items from two devices (#42)`
- `chore: bump vitest`

**Pre-commit unit tests.** The `pre-commit` hook (lefthook) runs the Vitest unit tests on every commit, and they must be green. A failing hook means fixing the code or the test, then committing again; never bypass it with `--no-verify`. The tests are the safety net that makes autonomous merging acceptable.

## Pull requests

One PR per story or task. The title follows the commit format. The body follows `.github/pull_request_template.md`:

```markdown
Closes #<issue>

## What changed
<two or three lines>

## How it was tested
<the gate for the current test stage and what ran>

## Notes
<follow-ups, anything Maarten should look at>
```

The body ends with the Notes section: no "🤖 Generated with Claude Code" line or other Claude attribution.

`Closes #<issue>` links the PR to its issue and closes the issue on merge. Merge with a merge commit, not squash or rebase, so the Conventional Commits stay in the history, and delete the branch afterwards.

## Test stages

The current stage is the `Test stage: <n>` line in the repo's `CLAUDE.md`. Maarten sets it; Claude reads it before every merge. CI reads the same line to decide which jobs run.

| Stage | Gate before a PR may merge |
| --- | --- |
| 1 | Vitest unit tests green locally (pre-commit hook) |
| 2 | Stage 1, plus Vitest green in CI |
| 3 | Stage 2, plus a feature spec file per Gherkin scenario, written test-first, green in CI |
| 4 | Stage 3, plus contract tests where Maarten has marked them as needed |

## Merge checklist

Claude merges a PR without asking only when all of these hold:

- The gate for the current test stage is met.
- Every CI check is green; none pending or skipped because of a failure.
- The body says `Closes #<issue>`, and the issue's acceptance criteria are covered as far as the current stage asks.
- The branch is up to date with `main` and has no conflicts.
- No review threads are unresolved.

Then merge with `gh pr merge <number> --merge --delete-branch`. If anything fails, leave the PR open, comment on it with what is missing, and keep its Status at In review.

## Picking up the next story

When asked for "the next story" or similar:

1. Take the top Ready story in the lowest open phase, in board order.
2. Move it to In progress and create its branch.
3. Read its acceptance criteria. They are the design: don't run a separate brainstorming session unless Maarten asks for one. If a scenario needs a test approach the project doesn't use yet, ask Maarten before writing code.
4. Implement in small Conventional commits.
5. Open the PR and move the story to In review.
6. Merge it if the merge checklist passes; otherwise report what's missing.

## Tools

- `gh` CLI version 2.94 or later handles issue types, sub-issues and dependencies from `gh issue`; check `gh issue create --help` for the exact flags. `gh issue create --milestone` sets the milestone, and `gh project item-add` and `gh project item-edit` set board fields.
- The GitHub MCP server is the alternative, with tools for issues, sub-issues and projects; `docs/SETUP.md` shows how to connect it. The `issue-authoring`, `project-planning` and `pull-request-authoring` skills are written for its tools; with only `gh`, do the same steps through `gh`.
- This skill sets Kivumi's conventions on top of those skills; where they differ, this one wins.
