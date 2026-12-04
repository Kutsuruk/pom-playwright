import { test } from '../fixtures/pom.fixture';

test.describe('Check workflow of Status codes page', () => {
  test('Open status page and verify a status', async ({ pm }) => {
    await pm.statusCodesPage.openStatusCodesPage();
    await pm.statusCodesPage.openStatusPage();
    await pm.statusCodesPage.returnFromPage();
  });
});
