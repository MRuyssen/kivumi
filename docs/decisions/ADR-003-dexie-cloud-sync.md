# ADR-003: Dexie with Dexie Cloud's free edition for local-first sync

## Status
Accepted

## Date
2026-12-05

## Context
Maarten (Android) and Eri (iPhone) share a household space and can share personal agendas. Data must work offline, sync between two people on different phones, and cost nothing. Sync between two people always needs some server in the middle.

## Decision
Store data locally in Dexie (IndexedDB, Apache-2.0) and sync it through Dexie Cloud's free edition (3 production users, unlimited devices, 100 MB, no expiry). Spaces map to Dexie Cloud realms. Sign-in is Dexie Cloud's emailed one-time code; a QR code carries the household invite. Separate development and production databases. See the `dexie-data` skill.

## Alternatives Considered

### InstantDB
Was the runner-up; its team joined OpenAI, new cloud signups are closed and hosted apps shut down on 31 Aug 2027.

### Firebase (Spark plan)
Mature and free within quotas (Firestore 1 GiB, 20K writes and 50K reads a day), but Cloud Functions need the paid Blaze plan, and it isn't local-first by design.

### Supabase (free plan)
Projects pause after a week of inactivity: a holiday would stop sync.

### Self-hosted sync (PocketBase, own server)
Needs a server that runs all the time, which isn't free.

## Consequences
- Dexie Cloud's server is closed source: all data access goes through repositories in `src/data/`, and a JSON export/import exists from Phase 2, so the sync service can be replaced.
- A phone may clear web view storage when space runs low; the cloud copy restores it, only unsynced changes are at risk.
- Reminders added by the other person are armed after the recipient's device syncs.
