import type { Messages } from './types';

export type Translate = (key: string, values?: Record<string, string | number>) => string;

/**
 * Looks up a key and fills in its {{name}} placeholders.
 * A key without a text shows the key itself, so a missing translation is easy to spot.
 */
export function createTranslate(texts: Record<string, string>): Translate {
  return (key, values = {}) => {
    const text = texts[key];
    if (text === undefined) return key;
    return text.replace(/\{\{(\w+)\}\}/g, (placeholder, name: string) =>
      name in values ? String(values[name]) : placeholder,
    );
  };
}

/** The keys that one language has and the other is missing, sorted. */
export function compareKeys(messages: Messages): { missingInEn: string[]; missingInJa: string[] } {
  const en = Object.keys(messages.en);
  const ja = Object.keys(messages.ja);
  return {
    missingInEn: ja.filter((key) => !(key in messages.en)).sort(),
    missingInJa: en.filter((key) => !(key in messages.ja)).sort(),
  };
}
