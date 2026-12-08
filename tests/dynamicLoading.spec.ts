import { expect, test } from '../fixtures/pom.fixture';

test.describe('Dynamic loading', () => {
  for (const exampleNumber of [1, 2] as const) {
    test(`Wait for the result in example ${exampleNumber}`, async ({ pm }) => {
      await pm.dynamicLoadingPage.openExample(exampleNumber);
      await pm.dynamicLoadingPage.startLoading();
      await expect(pm.dynamicLoadingPage.completionMessage).toBeVisible({ timeout: 10000 });
    });
  }
});
