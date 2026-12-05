# ADR-001: One React web app, wrapped with Capacitor for Android and iOS

## Status
Accepted

## Date
2026-12-05

## Context
Kivumi has to run on Maarten's Android phone, Eri's iPhone and in a browser, built by one person with Claude Code, at no running cost. The calendar library chosen (DayFlow) is a web component library for React, Vue, Svelte and Angular.

## Decision
Build one React + TypeScript web app (Vite, Tailwind) and package it for Android and iOS with Capacitor (MIT). Native capabilities (notifications, alarm) go through Capacitor plugins behind platform adapters in `src/platform/`.

## Alternatives Considered

### React Native / Expo
Native UI and better performance for animation-heavy apps, but a second UI codebase or a port of DayFlow, and RN is a different component model from the web app. A planner is forms, lists and a calendar grid, which web views handle well.

### Tauri (desktop and mobile)
Good for desktop; its mobile support is less mature and adds Rust to the toolchain.

## Consequences
- One codebase; daily development happens in the browser with hot reload.
- Drag-and-drop on the timeline and scroll feel must be checked on real Android hardware early.
- A real alarm needs native code per platform (Phase 3).
- iOS builds need a Mac with Xcode.
