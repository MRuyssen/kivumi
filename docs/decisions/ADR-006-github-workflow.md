# ADR-006: GitHub Issues and Projects workflow with staged testing and autonomous merging

## Status
Accepted

## Date
2026-12-05

## Context
Claude Code writes most of the code, fast. Work needs to stay traceable from feature to story to pull request to test, and Claude should be able to run the loop without waiting for approval at every step, while test strategy stays Maarten's call.

## Decision
- Issues: Feature → Story (sub-issue, Gherkin acceptance criteria) → Task; Bug linked to its story. One Projects board with Status, Phase, Module, Platform and Size; a milestone per phase.
- Branches `<type>/<issue>-<slug>`; Conventional Commits on every commit (commit-msg hook); Vitest on every commit (pre-commit hook); PRs say `Closes #<issue>` and merge with a merge commit.
- Claude creates issues, moves the board, opens and merges PRs on its own when the merge checklist passes.
- Test stages (1: local Vitest, 2: + CI, 3: + spec per scenario test-first, 4: + contract tests) are set by Maarten in `CLAUDE.md`; CI reads the same line.
- Details: the `kivumi-github-workflow` skill.

## Alternatives Considered

### Squash merges
Cleaner history, but loses the per-commit Conventional messages.

### Claude only opens PRs, Maarten merges
Safer, but turns Maarten into the bottleneck; green hooks, CI and the stage gate carry that role instead.

## Consequences
- Unit tests must stay fast, since they run on every commit.
- Branch protection requires the `build` check (and `unit` from stage 2) but no approvals.
