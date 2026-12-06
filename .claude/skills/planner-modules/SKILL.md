---
name: planner-modules
description: Kivumi's module architecture: the KivumiModule contract, the registry, src/modules.ts as the only place features are named, and how to add, change or remove a feature without touching the core. Use whenever code in the Kivumi repo adds a screen, a feature folder, a database table or anything under src/features, src/core, src/data or src/platform.
---

# Kivumi module architecture

Kivumi is built so a feature can be added or deleted without breaking anything else. Maarten reviews code that is written fast, so the structure has to stay obvious: one contract, one registration list, no hidden links between features.

## The layers

```
src/
  core/        contract (module.ts), registry, domain types, language, theme
  data/        Dexie schema, sync, repositories
  platform/    notifier, alarm, device: web + native (Capacitor) adapters
  features/
    <id>/      one folder per feature, exporting one KivumiModule
  modules.ts   composition root: the ONLY file that imports features
  App.tsx      shell: navigation + the active module's view
```

Import rules, which keep features removable:

| From | May import |
| --- | --- |
| `features/<id>/` | `core/`, `data/`, `platform/`, its own files |
| `core/` | nothing under `features/`; nothing from `platform/` implementations |
| `data/`, `platform/` | `core/` |
| `modules.ts` | `core/registry` and each feature's `index.ts` |

A feature never imports another feature. When two features need the same thing, it moves into `core/` (types, pure logic) or `data/` (storage). When one feature reacts to another (for example reminders reacting to blocks), it reads the shared data through `data/` repositories, not through the other feature's code.

## The contract

`src/core/module.ts` defines `KivumiModule`: `id`, `labelKey` (translation key of its navigation name), `order`, `View`, `messages` (its English and Japanese texts, every key starting with `<id>.`), and optional `tables` (Dexie table definitions this module owns). Extend the interface in `core/` when every module needs a new capability (for example settings panels or menu items); never add feature-specific fields to it.

`createRegistry` (in `src/core/registry.ts`) sorts modules for navigation, merges every module's messages with the core's, and fails fast on a duplicate id, on two modules claiming the same table, or on a message key outside the module's namespace. Its tests in `registry.test.ts` are the safety net for the contract: extend them whenever the contract grows.

## Adding a feature

1. Create `src/features/<id>/` with an `index.ts` exporting `<camelCaseId>Module: KivumiModule`.
2. Put its screen, logic and tests inside that folder; logic as plain functions with Vitest tests next to them.
3. Declare any tables it owns in `tables`; schema changes follow the `dexie-data` skill.
4. Add one import and one list entry in `src/modules.ts`.
5. Shared UI scenarios for its stories go in `tests/shared/` (see `CLAUDE.md`, Testing).

## Removing a feature

1. Delete its folder.
2. Delete its line and import in `src/modules.ts`.
3. Run typecheck and tests: anything that breaks was an import rule violation; fix it by moving the shared piece into `core/` or `data/`.

Its tables stay in the database, unused, so existing data is never destroyed by removing code.

## Platform adapters

Features never call Capacitor plugins or browser notification APIs directly. They call interfaces in `platform/` (notifier, alarm, device), which have a web implementation and a native one, chosen at startup by whether the app runs inside Capacitor. This keeps every feature testable in the browser and in Vitest with a fake adapter.

## Strings and styling

- Every visible string goes through the translation layer (see `i18n-en-ja`): the module's texts sit in its `messages.ts`, and components read them with `useI18n().t(key)`.
- Styling is Tailwind utility classes in the component; shared design tokens live in `src/index.css` under `@theme`.
- Locate UI in tests by role, label and text, which also keeps the app accessible.
