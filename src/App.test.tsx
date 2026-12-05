import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { createRegistry } from './core/registry';

const registry = createRegistry([
  { id: 'calendar', label: 'Calendar', order: 1, View: () => <p>Calendar screen</p> },
  { id: 'focus', label: 'Focus', order: 2, View: () => <p>Focus screen</p> },
]);

describe('App shell', () => {
  it('shows the app name and the first module', () => {
    render(<App registry={registry} />);
    expect(screen.getByRole('heading', { name: 'Kivumi' })).toBeInTheDocument();
    expect(screen.getByText('Calendar screen')).toBeInTheDocument();
  });

  it('switches module from the navigation', async () => {
    render(<App registry={registry} />);
    await userEvent.click(screen.getByRole('button', { name: 'Focus' }));
    expect(screen.getByText('Focus screen')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Focus' })).toHaveAttribute('aria-current', 'page');
  });
});
