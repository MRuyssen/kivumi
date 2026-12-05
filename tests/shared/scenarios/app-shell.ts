import { AppShell } from '../pages/AppShell';
import type { Scenario } from './context';

/**
 * Shared scenarios: plain async functions run by tests/web (Playwright) and
 * tests/mobile (Mobilewright, inside the app's web view).
 * Name scenarios after their story once issues exist: "#42 items added by either person appear".
 */
export const appShellScenarios: Record<string, Scenario> = {
  'shows the app name and the calendar module': async ({ page, expect }) => {
    const shell = new AppShell(page);
    await expect(shell.title).toBeVisible();
    await expect(shell.moduleButton('Calendar')).toHaveAttribute('aria-current', 'page');
  },
};
