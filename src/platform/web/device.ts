import type { Device } from '../types';

/** The browser APIs the web device uses; tests pass fakes. */
export interface DeviceApis {
  navigator: {
    wakeLock?: { request(type: 'screen'): Promise<{ release(): Promise<void> }> };
    storage?: { persisted(): Promise<boolean>; persist(): Promise<boolean> };
  };
  document: {
    visibilityState: DocumentVisibilityState;
    addEventListener(type: 'visibilitychange', listener: () => void): void;
    removeEventListener(type: 'visibilitychange', listener: () => void): void;
  };
}

const browserApis = (): DeviceApis => ({ navigator: globalThis.navigator, document: globalThis.document });

export function createWebDevice({ navigator, document }: DeviceApis = browserApis()): Device {
  return {
    async keepScreenOn() {
      const wakeLock = navigator.wakeLock;
      if (!wakeLock) return async () => {};

      const take = () => wakeLock.request('screen').catch(() => undefined);
      let lock = await take();
      let released = false;

      // The browser drops the lock when the page is hidden; take it again when it's back.
      const onVisibilityChange = async () => {
        if (!released && document.visibilityState === 'visible') lock = await take();
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      return async () => {
        released = true;
        document.removeEventListener('visibilitychange', onVisibilityChange);
        await lock?.release();
      };
    },

    async requestPersistentStorage() {
      const storage = navigator.storage;
      if (!storage?.persist) return false;
      try {
        return (await storage.persisted()) || (await storage.persist());
      } catch {
        return false;
      }
    },
  };
}
