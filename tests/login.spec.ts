import test from '@playwright/test';
import ManagePage from '../pages/ManagePage';

test.describe('Login flow', () => {
  let mp: ManagePage;

  test.beforeEach(({ page }) => {
    mp = new ManagePage(page);
  });

  test('Login with valid credentials', async () => {
    await mp.loginPage.openLoginPage();
    await mp.loginPage.userLogin('tomsmith', 'SuperSecretPassword!');
    await mp.securePage.assertSuccess();
  });

  test('Failed login', async () => {
    await mp.loginPage.openLoginPage();
    await mp.loginPage.userLogin('failed', 'failed');
    await mp.loginPage.failedUserLogin();
  });
});
