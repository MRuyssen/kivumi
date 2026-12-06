import { describe, expect, it, vi } from 'vitest';
import { createWebNotifier, type NotificationApi } from './notifier';

function fakeNotificationApi(permission: NotificationPermission, { throws = false } = {}) {
  const shown: Array<{ title: string; options?: NotificationOptions }> = [];
  const Api = class {
    static permission = permission;
    static requestPermission = vi.fn(async () => 'granted' as NotificationPermission);
    constructor(title: string, options?: NotificationOptions) {
      if (throws) throw new TypeError('Illegal constructor');
      shown.push({ title, options });
    }
  };
  return { Api: Api as unknown as NotificationApi, shown };
}

describe('web notifier', () => {
  it('says notifications are unsupported when the browser has no Notification API', async () => {
    const notifier = createWebNotifier(undefined);
    expect(notifier.permission()).toBe('unsupported');
    expect(await notifier.requestPermission()).toBe('unsupported');
    expect(await notifier.show({ title: 'Cooking starts' })).toBe(false);
  });

  it('reports an undecided permission as "prompt"', () => {
    expect(createWebNotifier(fakeNotificationApi('default').Api).permission()).toBe('prompt');
  });

  it('asks for permission and returns the answer', async () => {
    const { Api } = fakeNotificationApi('default');
    expect(await createWebNotifier(Api).requestPermission()).toBe('granted');
    expect(Api.requestPermission).toHaveBeenCalledOnce();
  });

  it('shows a notification when permission is granted', async () => {
    const { Api, shown } = fakeNotificationApi('granted');
    const result = await createWebNotifier(Api).show({ title: 'Cooking starts', body: 'In 10 minutes', tag: 'block-1' });
    expect(result).toBe(true);
    expect(shown).toEqual([{ title: 'Cooking starts', options: { body: 'In 10 minutes', tag: 'block-1' } }]);
  });

  it('shows nothing without permission', async () => {
    const { Api, shown } = fakeNotificationApi('denied');
    expect(await createWebNotifier(Api).show({ title: 'Cooking starts' })).toBe(false);
    expect(shown).toEqual([]);
  });

  it('returns false when the browser refuses to create the notification (Chrome on Android)', async () => {
    const { Api } = fakeNotificationApi('granted', { throws: true });
    expect(await createWebNotifier(Api).show({ title: 'Cooking starts' })).toBe(false);
  });
});
