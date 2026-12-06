import { describe, expect, it, vi } from 'vitest';
import { createWebDevice, type DeviceApis } from './device';

function fakePage() {
  const listeners = new Set<() => void>();
  const page = {
    visibilityState: 'visible' as DocumentVisibilityState,
    addEventListener: (_type: string, listener: () => void) => void listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => void listeners.delete(listener),
  };
  const setVisibility = async (state: DocumentVisibilityState) => {
    page.visibilityState = state;
    for (const listener of [...listeners]) listener();
    await Promise.resolve();
  };
  return { page, setVisibility };
}

function fakeWakeLock() {
  const sentinels: Array<{ release: ReturnType<typeof vi.fn> }> = [];
  const request = vi.fn(async () => {
    const sentinel = { release: vi.fn(async () => {}) };
    sentinels.push(sentinel);
    return sentinel;
  });
  return { wakeLock: { request }, sentinels };
}

const apis = (overrides: Partial<DeviceApis>): DeviceApis => ({ navigator: {}, document: fakePage().page, ...overrides });

describe('web device: keep the screen on', () => {
  it('takes a screen wake lock and lets it go when asked', async () => {
    const { wakeLock, sentinels } = fakeWakeLock();
    const release = await createWebDevice(apis({ navigator: { wakeLock } })).keepScreenOn();

    expect(wakeLock.request).toHaveBeenCalledWith('screen');
    await release();
    expect(sentinels[0].release).toHaveBeenCalledOnce();
  });

  it('takes the lock again when the page comes back into view, until released', async () => {
    const { wakeLock } = fakeWakeLock();
    const { page, setVisibility } = fakePage();
    const release = await createWebDevice(apis({ navigator: { wakeLock }, document: page })).keepScreenOn();

    await setVisibility('hidden');
    await setVisibility('visible');
    expect(wakeLock.request).toHaveBeenCalledTimes(2);

    await release();
    await setVisibility('hidden');
    await setVisibility('visible');
    expect(wakeLock.request).toHaveBeenCalledTimes(2);
  });

  it('does nothing, without failing, when the browser has no Wake Lock API', async () => {
    const release = await createWebDevice(apis({})).keepScreenOn();
    await expect(release()).resolves.toBeUndefined();
  });

  it('does not fail when the browser refuses the lock', async () => {
    const wakeLock = { request: vi.fn(async () => Promise.reject(new Error('NotAllowedError'))) };
    const release = await createWebDevice(apis({ navigator: { wakeLock } })).keepScreenOn();
    await expect(release()).resolves.toBeUndefined();
  });
});

describe('web device: persistent storage', () => {
  it('is true without asking when storage is already persistent', async () => {
    const storage = { persisted: vi.fn(async () => true), persist: vi.fn(async () => true) };
    expect(await createWebDevice(apis({ navigator: { storage } })).requestPersistentStorage()).toBe(true);
    expect(storage.persist).not.toHaveBeenCalled();
  });

  it('asks the browser and returns its answer', async () => {
    const storage = { persisted: vi.fn(async () => false), persist: vi.fn(async () => false) };
    expect(await createWebDevice(apis({ navigator: { storage } })).requestPersistentStorage()).toBe(false);
    expect(storage.persist).toHaveBeenCalledOnce();
  });

  it('is false when the browser cannot keep storage', async () => {
    expect(await createWebDevice(apis({})).requestPersistentStorage()).toBe(false);
  });
});
