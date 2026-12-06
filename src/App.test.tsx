import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { createRegistry } from './core/registry';
import { I18nProvider } from './core/i18n/I18nProvider';

const registry = createRegistry([
  {
    id: 'calendar',
    labelKey: 'calendar.label',
    order: 1,
    View: () => <p>Calendar screen</p>,
    messages: { en: { 'calendar.label': 'Calendar' }, ja: { 'calendar.label': 'カレンダー' } },
  },
  {
    id: 'focus',
    labelKey: 'focus.label',
    order: 2,
    View: () => <p>Focus screen</p>,
    messages: { en: { 'focus.label': 'Focus' }, ja: { 'focus.label': '集中' } },
  },
]);

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

function renderApp({ deviceLanguages = ['en-US'], storage = memoryStorage() } = {}) {
  return render(
    <I18nProvider messages={registry.messages} storage={storage} deviceLanguages={deviceLanguages}>
      <App registry={registry} />
    </I18nProvider>,
  );
}

const moduleMenu = () => screen.getByRole('navigation');

describe('App shell', () => {
  it('shows the app name and the first module', () => {
    renderApp();
    expect(screen.getByRole('heading', { name: 'Kivumi' })).toBeInTheDocument();
    expect(screen.getByText('Calendar screen')).toBeInTheDocument();
  });

  it('switches module from the navigation', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Focus' }));
    expect(screen.getByText('Focus screen')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Focus' })).toHaveAttribute('aria-current', 'page');
  });
});

describe('#4 Switch the app between English and Japanese', () => {
  it('the app follows the device language on first start', () => {
    renderApp({ deviceLanguages: ['ja-JP'] });
    expect(moduleMenu()).toHaveAccessibleName('メニュー');
    expect(screen.getByRole('button', { name: 'カレンダー' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '集中' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('ja');
  });

  it('change the language in settings, and the choice is kept after a reload', async () => {
    const storage = memoryStorage();
    const { unmount } = renderApp({ storage });
    expect(screen.getByRole('button', { name: 'Calendar' })).toBeInTheDocument();

    await userEvent.selectOptions(screen.getByLabelText('Language'), '日本語');
    expect(screen.getByRole('button', { name: 'カレンダー' })).toBeInTheDocument();

    unmount();
    renderApp({ storage, deviceLanguages: ['en-US'] });
    expect(screen.getByRole('button', { name: 'カレンダー' })).toBeInTheDocument();
    expect(screen.getByLabelText('言語')).toHaveValue('ja');
  });
});
