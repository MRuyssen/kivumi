import type { expect, Page } from '@playwright/test';

/**
 * What every shared scenario receives. The runner passes its own `expect`:
 * Playwright's on the web, Mobilewright's on a phone, so web-first assertions
 * always come from the framework that owns the locators.
 */
export interface ScenarioContext {
  page: Page;
  expect: typeof expect;
}

export type Scenario = (ctx: ScenarioContext) => Promise<void>;
