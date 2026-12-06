# data/

Kivumi's one Dexie database and the repositories in front of it (dexie-data skill).

- `db.ts`: opens the `kivumi` database; schema versions built from the modules' `tables`.
- `repositories/`: the only way features read and write data, one file per table.
- `DataProvider.tsx`: gives features the repositories through `useRepositories()`.

Dexie Cloud sync arrives in Phase 2 (docs/decisions/ADR-003-dexie-cloud-sync.md); features keep
calling the same repositories, so the sync service stays swappable.
