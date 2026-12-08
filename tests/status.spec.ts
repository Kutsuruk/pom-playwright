import { test } from '../fixtures/pom.fixture';

test.describe('Check workflow of Status codes page', () => {
  for (const code of [200, 301, 404, 500]) {
    test(`Open and verify ${code} status page`, async ({ pm }) => {
      await pm.statusCodesPage.openStatusCodesPage();
      await pm.statusCodesPage.openStatusPage(code);
    });
  }
});
