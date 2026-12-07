import type { CapacitorConfig } from '@capacitor/cli';

// The Android (and later iPhone) app: the Vite build in dist/ inside a native web view.
const config: CapacitorConfig = {
  appId: 'app.kivumi',
  appName: 'Kivumi',
  webDir: 'dist',
};

export default config;
