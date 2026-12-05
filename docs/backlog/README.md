# Starting backlog

These files are the source for the first GitHub issues. Ask Claude Code to create them; once they exist on GitHub, GitHub is the source of truth and these files are not kept in sync.

| File | Milestone |
| --- | --- |
| [phase-0.md](phase-0.md) | Phase 0 · Foundation |
| [phase-1.md](phase-1.md) | Phase 1 · Core planner |

## How to read an entry

- `##` heading: a **Feature** issue. Its stories become sub-issues.
- `###` heading starting with `Story:` or `Task:`: a sub-issue of that type.
- The `Fields` line sets the board fields: Module, Platform, Phase, Size.
- Acceptance criteria are Gherkin scenarios. At test stage 3 and up, each scenario gets its own shared UI scenario in `tests/shared/scenarios/` before the code.
- Titles become the issue titles as written.

Phases 2 to 4 are added when Phase 1 reaches its gate, using what was learned.
