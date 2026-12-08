import { test, expect } from '../fixtures/pom.fixture';

test.describe('Login flow', () => {
  test('Login with valid credentials', async ({ pm, validUser }) => {
    await pm.loginPage.openLoginPage();
    await pm.loginPage.userLogin(validUser.username, validUser.password);
    await pm.securePage.assertSuccess();
  });

  test('Reject an invalid username', async ({ pm, invalidUser, validUser }) => {
    await pm.loginPage.openLoginPage();
    await pm.loginPage.userLogin(invalidUser.username, validUser.password);
    await pm.loginPage.failedUserLogin('Your username is invalid!');
  });

  test('Reject an invalid password', async ({ pm, invalidUser, validUser }) => {
    await pm.loginPage.openLoginPage();
    await pm.loginPage.userLogin(validUser.username, invalidUser.password);
    await pm.loginPage.failedUserLogin('Your password is invalid!');
  });
});
