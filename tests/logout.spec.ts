import { test } from '../fixtures/pom.fixture';

test.describe('Logout flow', () => {
  test('Logout from secure page', async ({ pm }) => {
    await pm.securePage.openSecurePage();
    await pm.securePage.assertSecurePageVisible();
    await pm.securePage.logout();
    await pm.loginPage.assertLoginFormVisible();
  });
});
