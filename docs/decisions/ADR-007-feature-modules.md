# ADR-007: Feature modules with one composition root

## Status
Accepted

## Date
2026-12-05

## Context
Features will be added (Kanban later) and possibly removed. Code written quickly by an agent drifts towards hidden coupling. Maarten needs to understand the structure at a glance.

## Decision
Each feature lives in `src/features/<id>/` and exports one `KivumiModule` (id, label, order, view, owned tables). `src/modules.ts` is the only file that imports features; `createRegistry` validates them (no duplicate ids, no table claimed twice). The core never imports features, and features never import each other. See the `planner-modules` skill.

## Alternatives Considered

### Feature folders without a contract
Simpler at first, but nothing stops features importing each other.

### A plugin system loaded at runtime
More flexible than needed for one app with a handful of features.

## Consequences
- Removing a feature is deleting its folder and one line; its tables stay in the database, unused.
- Cross-feature behaviour goes through shared data in `src/data/`, not direct calls.
