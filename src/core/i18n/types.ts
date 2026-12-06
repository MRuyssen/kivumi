export const LANGUAGES = ['en', 'ja'] as const;

export type Language = (typeof LANGUAGES)[number];

/** Texts by key, for every language. Each language has exactly the same keys. */
export type Messages = Record<Language, Record<string, string>>;
