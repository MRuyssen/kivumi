import { createContext, use, useEffect, useMemo, useState, type ReactNode } from 'react';
import { initialLanguage, saveLanguage, type LanguageStorage } from './language';
import { createTranslate, type Translate } from './translate';
import type { Language, Messages } from './types';

interface I18n {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translate;
}

const I18nContext = createContext<I18n | null>(null);

interface I18nProviderProps {
  messages: Messages;
  /** Where the chosen language is kept between visits (localStorage in the app). */
  storage: LanguageStorage;
  /** The device's preferred languages, most preferred first (navigator.languages in the app). */
  deviceLanguages: readonly string[];
  children: ReactNode;
}

export function I18nProvider({ messages, storage, deviceLanguages, children }: I18nProviderProps) {
  const [language, setLanguageState] = useState(() => initialLanguage(storage, deviceLanguages));

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<I18n>(
    () => ({
      language,
      t: createTranslate(messages[language]),
      setLanguage: (next) => {
        saveLanguage(storage, next);
        setLanguageState(next);
      },
    }),
    [language, messages, storage],
  );

  return <I18nContext value={value}>{children}</I18nContext>;
}

/** The current language, a way to change it, and t() to look up texts. */
export function useI18n(): I18n {
  const i18n = use(I18nContext);
  if (!i18n) throw new Error('useI18n needs an <I18nProvider> around the app');
  return i18n;
}
