import { expect, test } from '@playwright/test';
import { appShellScenarios } from '../shared/scenarios/app-shell';

for (const [name, scenario] of Object.entries(appShellScenarios)) {
  test(name, async ({ page }) => {
    await page.goto('/');
    await scenario({ page, expect });
  });
}
