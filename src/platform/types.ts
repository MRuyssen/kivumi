/**
 * What features may ask of the phone or browser. Features use these interfaces only,
 * never a browser API for these jobs or a Capacitor package; src/main.tsx picks the
 * implementation at startup (web now, native from Phase 3).
 */

/** "prompt": not decided yet. "unsupported": this browser or device can't show notifications. */
export type NotifyPermission = 'granted' | 'denied' | 'prompt' | 'unsupported';

export interface Notifier {
  permission(): NotifyPermission;
  /** Asks the person when it hasn't been decided yet, and returns the outcome. */
  requestPermission(): Promise<NotifyPermission>;
  /** Shows a notification now. False when it can't: no permission or no support. */
  show(notification: { title: string; body?: string; tag?: string }): Promise<boolean>;
}

export interface Device {
  /** Keeps the screen on (focus timer) until the returned function is called. */
  keepScreenOn(): Promise<() => Promise<void>>;
  /** Asks not to clear Kivumi's data when the device runs low on space. True when granted. */
  requestPersistentStorage(): Promise<boolean>;
}

export interface Platform {
  kind: 'web' | 'native';
  notifier: Notifier;
  device: Device;
}
