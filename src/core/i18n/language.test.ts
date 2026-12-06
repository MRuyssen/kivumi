import { describe, expect, it } from 'vitest';
import { detectLanguage, initialLanguage, nativeName, saveLanguage } from './language';

function memoryStorage(entries: Record<string, string> = {}) {
  const data = new Map(Object.entries(entries));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe('detectLanguage', () => {
  it.each([
    [['ja-JP'], 'ja'],
    [['ja'], 'ja'],
    [['en-GB', 'ja-JP'], 'en'],
    [['nl-BE', 'ja-JP'], 'ja'],
    [['nl-BE', 'fr-BE'], 'en'],
    [[], 'en'],
  ])('picks the first supported device language from %j', (deviceLanguages, expected) => {
    expect(detectLanguage(deviceLanguages)).toBe(expected);
  });
});

describe('initialLanguage', () => {
  it('follows the device language when nothing was chosen yet', () => {
    expect(initialLanguage(memoryStorage(), ['ja-JP'])).toBe('ja');
  });

  it('keeps the language chosen earlier', () => {
    const storage = memoryStorage();
    saveLanguage(storage, 'ja');
    expect(initialLanguage(storage, ['en-US'])).toBe('ja');
  });

  it('ignores a saved value that is not a supported language', () => {
    expect(initialLanguage(memoryStorage({ 'kivumi.language': 'fr' }), ['en-US'])).toBe('en');
  });
});

describe('nativeName', () => {
  it('names each language in that language', () => {
    expect(nativeName('en')).toBe('English');
    expect(nativeName('ja')).toBe('日本語');
  });
});
