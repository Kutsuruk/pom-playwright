import { test } from '../fixtures/pom.fixture';

test.describe('Logout flow', () => {
  test('Logout from secure page', async ({ pm, validUser }) => {
    await pm.loginPage.openLoginPage();
    await pm.loginPage.userLogin(validUser.username, validUser.password);
    await pm.securePage.assertSuccess();
    await pm.securePage.logout();
    await pm.loginPage.assertLoginFormVisible();
  });
});
