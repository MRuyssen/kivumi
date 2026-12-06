import type { Platform } from '../types';
import { createWebDevice } from './device';
import { createWebNotifier } from './notifier';

/** The platform for a browser or a web view; also used inside the Android app until Phase 3. */
export function createWebPlatform(): Platform {
  return { kind: 'web', notifier: createWebNotifier(), device: createWebDevice() };
}
