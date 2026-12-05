---
name: dexie-data
description: Kivumi's data layer on Dexie (IndexedDB) and Dexie Cloud: one database, versioned schema built from module tables, repositories as the only way in, spaces as Dexie Cloud realms, UTC times, dev versus production database, JSON backup. Use whenever Kivumi code reads or writes data, changes a table, touches sync or sign-in, or adds anything under src/data.
---

# Kivumi data layer

Kivumi is local-first: every device keeps its own Dexie database and Dexie Cloud (free edition: 3 users, 100 MB) syncs it between Maarten's and Eri's devices. The sync server is a hosted, closed-source service, so the rest of the app must never depend on it directly.

Dexie Cloud's API details (id generation, realms, members, roles, sign-in) change between versions. Before writing sync or sharing code, read the current docs at https://dexie.org/cloud/docs/ and follow them over anything remembered.

## Rules

- **One database**, named `kivumi`, defined in `src/data/`.
- **Schema from the modules.** Table definitions come from each module's `tables` (merged by the registry); `src/data/` turns them into Dexie `version(n).stores(...)` calls.
- **Never edit a released schema version.** Add a new version with an upgrade function and a unit test for the upgrade (fake-indexeddb in Vitest).
- **Repositories are the only way in.** Features call repository functions in `src/data/repositories/`; no feature imports Dexie or `dexie-cloud-addon` directly. This is what keeps the sync service swappable.
- **Times** are stored as UTC ISO strings plus an IANA time zone; conversion happens at the edges (UI, reminders).
- **Spaces map to realms.** One realm per personal space and one for the household; every synced record carries its space's realm. Private blocks stay in their owner's space; the other person sees them only as Busy, which the repository produces, not the UI.
- **Device-only settings** (notification permission state, theme, last view) live in a separate local table that is never synced.

## Environments

| Build | Dexie Cloud database |
| --- | --- |
| `npm run dev`, debug app builds, tests | development database |
| Released web build, TestFlight, Maarten's daily Android build | production database |

The database URL comes from `VITE_DEXIE_CLOUD_URL` in `.env.development` and `.env.production` (not committed if it ever holds secrets). An experiment must never touch the production database.

## Safety net

- A JSON export and import of all of a user's spaces exists from Phase 2 onward, so Kivumi can move off Dexie Cloud if it ever has to.
- Phones can clear a web view's storage when space runs low; the cloud copy restores it. Only unsynced changes are at risk, so sync runs on app open, on resume, and in the background on Android.
