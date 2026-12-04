import { test, expect } from '../fixtures/pom.fixture';

test.describe('Login flow', () => {
  test('Login with valid credentials', async ({ pm, validUser }) => {
    await pm.loginPage.openLoginPage();
    await pm.loginPage.userLogin(validUser.username, validUser.password);
    await pm.securePage.assertSuccess();
  });

  test('Failed login', async ({ pm, invalidUser }) => {
    await pm.loginPage.openLoginPage();
    await pm.loginPage.userLogin(invalidUser.username, invalidUser.password);
    await pm.loginPage.failedUserLogin();
  });
});
