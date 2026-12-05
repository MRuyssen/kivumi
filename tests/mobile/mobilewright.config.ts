import { defineConfig } from 'mobilewright';

// Runs the shared scenarios inside the Kivumi app on an emulator, simulator or real phone.
// Requires a DEBUG build (debuggable Android / iOS development build): release and TestFlight
// builds can't be automated. bundleId must match the Capacitor appId in capacitor.config.ts.
export default defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.ts',
  timeout: 60_000,
  reporter: 'list',
  projects: [
    { name: 'android-emulator', use: { platform: 'android', bundleId: 'app.kivumi', deviceType: 'emulator' } },
    { name: 'ios-simulator', use: { platform: 'ios', bundleId: 'app.kivumi', deviceType: 'simulator' } },
    { name: 'android-phone', use: { platform: 'android', bundleId: 'app.kivumi', deviceType: 'real' } },
    { name: 'iphone', use: { platform: 'ios', bundleId: 'app.kivumi', deviceType: 'real' } },
  ],
});
