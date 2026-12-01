import test from '@playwright/test';
import ManagePage from '../pages/ManagePage';

test.describe('Check workflow of Status codes page', () => {
  let mp: ManagePage;

  test.beforeEach(async ({ page }) => {
    mp = new ManagePage(page);
    await mp.statusCodesPage.openStatusCodesPage();
  });

  test('Open status page and verify a status', async () => {
    await mp.statusCodesPage.openStatusPage();
    await mp.statusCodesPage.returnFromPage();
  });
});
