import { useState } from 'react';
import type { Registry } from './core/registry';
import { useI18n } from './core/i18n/I18nProvider';
import { isLanguage, nativeName } from './core/i18n/language';
import { LANGUAGES } from './core/i18n/types';

export function App({ registry }: { registry: Registry }) {
  const { t, language, setLanguage } = useI18n();
  const [activeId, setActiveId] = useState(registry.modules[0]?.id);
  const active = activeId ? registry.get(activeId) : undefined;

  return (
    <div className="flex h-dvh flex-col bg-white px-safe text-neutral-900">
      <header className="shrink-0 border-b border-neutral-200 pt-safe">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
          <h1 className="text-xl font-semibold tracking-tight">{t('app.name')}</h1>
          <nav aria-label={t('app.modules')}>
            <ul className="flex gap-2">
              {registry.modules.map((module) => (
                <li key={module.id}>
                  <button
                    type="button"
                    aria-current={module.id === activeId ? 'page' : undefined}
                    onClick={() => setActiveId(module.id)}
                    className="rounded-md px-3 py-1.5 text-sm aria-[current=page]:bg-neutral-900 aria-[current=page]:text-white"
                  >
                    {t(module.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <label className="flex items-center gap-2 text-sm text-neutral-600">
            {t('app.language')}
            <select
              value={language}
              onChange={(event) => isLanguage(event.target.value) && setLanguage(event.target.value)}
              className="rounded-md border border-neutral-300 bg-white px-2 py-1 text-neutral-900"
            >
              {LANGUAGES.map((code) => (
                <option key={code} value={code}>
                  {nativeName(code)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>
      <main className="min-h-0 flex-1 pb-safe">{active ? <active.View /> : null}</main>
    </div>
  );
}
