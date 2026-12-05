import { expect, test } from '@mobilewright/test';
import { appShellScenarios } from '../shared/scenarios/app-shell';
import type { ScenarioContext } from '../shared/scenarios/context';

for (const [name, scenario] of Object.entries(appShellScenarios)) {
  test(name, async ({ screen }) => {
    // The whole Capacitor app is one web view; attach to it and get a Playwright-compatible Page.
    const page = await screen.getByWebView().page();
    // Mobilewright's Page and expect implement Playwright's interfaces at runtime;
    // the casts only bridge the two packages' separate type declarations.
    await scenario({
      page: page as unknown as ScenarioContext['page'],
      expect: expect as unknown as ScenarioContext['expect'],
    });
  });
}
