import { LANGUAGES, type Language } from './types';

const STORAGE_KEY = 'kivumi.language';

export type LanguageStorage = Pick<Storage, 'getItem' | 'setItem'>;

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.includes(value as Language);
}

/** The first supported language in the device's preference list, English if there is none. */
export function detectLanguage(deviceLanguages: readonly string[]): Language {
  for (const tag of deviceLanguages) {
    const base = tag.toLowerCase().split('-')[0];
    if (isLanguage(base)) return base;
  }
  return 'en';
}

/** The language chosen earlier, or the device language when nothing was chosen yet. */
export function initialLanguage(storage: LanguageStorage, deviceLanguages: readonly string[]): Language {
  const saved = storage.getItem(STORAGE_KEY);
  return isLanguage(saved) ? saved : detectLanguage(deviceLanguages);
}

export function saveLanguage(storage: LanguageStorage, language: Language): void {
  storage.setItem(STORAGE_KEY, language);
}

/** The language's name in that language itself ("English", "日本語"), for the language setting. */
export function nativeName(language: Language): string {
  return new Intl.DisplayNames([language], { type: 'language' }).of(language) ?? language;
}
