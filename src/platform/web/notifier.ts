import type { Notifier, NotifyPermission } from '../types';

/** The parts of the browser's Notification API the web notifier uses. */
export type NotificationApi = Pick<typeof Notification, 'permission' | 'requestPermission'> &
  (new (title: string, options?: NotificationOptions) => unknown);

const toNotifyPermission = (permission: NotificationPermission): NotifyPermission =>
  permission === 'default' ? 'prompt' : permission;

/**
 * Notifications through the browser. Works while the page is open; notifications with
 * the app closed need the native notifier (Phase 3).
 */
export function createWebNotifier(api: NotificationApi | undefined = globalThis.Notification): Notifier {
  return {
    permission: () => (api ? toNotifyPermission(api.permission) : 'unsupported'),

    async requestPermission() {
      if (!api) return 'unsupported';
      return toNotifyPermission(await api.requestPermission());
    },

    async show({ title, body, tag }) {
      if (!api || api.permission !== 'granted') return false;
      try {
        new api(title, { body, tag });
        return true;
      } catch {
        // Chrome on Android only shows notifications through a service worker.
        return false;
      }
    },
  };
}
