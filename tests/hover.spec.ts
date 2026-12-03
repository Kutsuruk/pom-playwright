import test from '@playwright/test';
import ManagePage from '../pages/ManagePage';

test.describe('Verify hover effect for users cards', () => {
  let mp: ManagePage;

  test.beforeEach(async ({ page }) => {
    mp = new ManagePage(page);
    await mp.hoverPage.openHoverPage();
  });

  test('Hover on the first users card', async () => {
    await mp.hoverPage.hoverTheElement();
  });

  test('Redirect to the users profile after hover', async () => {
    await mp.hoverPage.redirectToTheProfile();
  });
});
