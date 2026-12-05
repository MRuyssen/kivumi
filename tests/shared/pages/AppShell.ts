import type { Locator, Page } from '@playwright/test';

/**
 * Page object for the app shell. Uses role, label and text locators only, so it works
 * in a desktop browser (Playwright) and inside the app's web view (Mobilewright).
 * Do not use page.route, screenshots, dialogs, addInitScript or browser contexts here.
 */
export class AppShell {
  readonly title: Locator;
  readonly nav: Locator;

  constructor(readonly page: Page) {
    this.title = page.getByRole('heading', { level: 1, name: 'Kivumi' });
    this.nav = page.getByRole('navigation', { name: 'Modules' });
  }

  moduleButton(label: string): Locator {
    return this.nav.getByRole('button', { name: label });
  }
}
