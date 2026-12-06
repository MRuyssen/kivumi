# platform/

The few things that differ between a browser and the phone apps, behind interfaces
(`types.ts`). Features call them through `usePlatform()`, never a browser API for these
jobs or a Capacitor plugin.

| Adapter | Does | Web (now) | Native (Phase 3) |
| --- | --- | --- | --- |
| `notifier` | permission, show a notification | Notification API, while the page is open | Capacitor local notifications |
| `device` | keep the screen on, ask for persistent storage | Screen Wake Lock API, `navigator.storage.persist()` | Capacitor plugins |
| `alarm` | real alarm | not available | Phase 3 native modules |

`src/main.tsx` picks the implementation at startup. Until Phase 3 the web adapters also
run inside the Android and iPhone apps' web view. See docs/SPEC.md, "Architecture and modules".
