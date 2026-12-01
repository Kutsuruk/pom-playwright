import test from '@playwright/test';
import ManagePage from '../pages/ManagePage';

test.describe('Logout flow', () => {
  let mp: ManagePage;

  test.beforeEach(({ page }) => {
    mp = new ManagePage(page);
  });

  test('Logout from secure page', async () => {
    await mp.loginPage.openLoginPage();
    await mp.loginPage.userLogin('tomsmith', 'SuperSecretPassword!');
    await mp.securePage.assertSuccess();
    await mp.securePage.logout();
  });
});
