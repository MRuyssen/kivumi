---
name: i18n-en-ja
description: Kivumi's English/Japanese rules: every visible string through a translation key, both languages updated in the same commit, natural polite Japanese, Intl for dates and times, DayFlow's ja locale for calendar strings. Use whenever Kivumi code adds or changes any text a person sees, a date or time format, or a translation file.
---

# English and Japanese in Kivumi

Kivumi is used by an English and Japanese-speaking couple. Both languages are first-class: a screen that works in English but shows raw keys or English in Japanese is a bug.

## Rules

- **No hard-coded visible strings.** Every label, button, message, notification and aria-label goes through the translation layer in `src/core/i18n/`: a small layer of Kivumi's own, no library. Components call `useI18n().t('key', { values })`; the shell's texts are in `src/core/messages.ts`, each feature's in its `messages.ts` (exported on its `KivumiModule`). The chosen language is kept in localStorage; until someone chooses, the app follows the device language. Tests may assert on English text.
- **Keys** are namespaced by module and say what the text is for: `routines.cooking.addItem`, `reminders.notification.startsIn`.
- **Both languages in the same commit.** Adding a key to English without Japanese fails the unit test that compares the two key sets.
- **Interpolation, never concatenation.** Word order differs between English and Japanese: `"{{title}} starts in {{minutes}} minutes"` / `"{{title}}まであと{{minutes}}分"`.
- **Japanese register:** natural, polite UI Japanese (です・ます where a sentence is needed, short noun phrases for buttons). Avoid literal translations of English idioms.
- **Unsure about a Japanese string?** Write the best version, list it under "Notes" in the PR so Eri or Maarten can check it, and keep going.
- **Dates and times** use `Intl.DateTimeFormat` with the user's language and time zone, never hand-built formats. Week starts follow the locale.
- **Calendar strings** come from DayFlow's localization plugin with its `ja` locale, not from Kivumi's own keys.
- **Clock with several time zones** (for example Belgium and Japan) shows each zone's name in the current language via `Intl.DisplayNames` or the zone's localized name.

## Testing

- A unit test checks that English and Japanese have exactly the same keys.
- Shared UI scenarios use English by default; a few key flows also run with Japanese selected to catch layout breaks from longer or shorter text.
