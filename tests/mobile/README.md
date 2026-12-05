# Mobile tests (Mobilewright)

Runs the scenarios in `../shared/` inside the Kivumi app's web view on Android and iOS,
with real touch and typing. Mobilewright is pinned to 1.0.0 on purpose: upgrade deliberately.

Separate package so the main app install stays light. Activate it once the Capacitor
projects exist (Phase 0 creates Android; iOS follows):

```bash
cd tests/mobile
npm install
npx mobilewright doctor      # checks Xcode / Android SDK / adb
npx mobilewright devices     # lists emulators, simulators, phones
npm test -- --project android-emulator
```

Rules:
- Debug builds only (Android `debuggable`, iOS development build). TestFlight builds get the manual checklist.
- A real iPhone needs Mobilewright's device agent installed with a development provisioning profile.
- Shared scenarios may not use `page.route`, screenshots, dialogs, `addInitScript` or browser contexts.
- Mobile-only checks (notification permission, app in background, reminders with the app closed)
  go in `native-*.spec.ts` here, using the `device` and `screen` fixtures.
