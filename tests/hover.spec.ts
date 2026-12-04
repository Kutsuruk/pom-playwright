import { test } from '../fixtures/pom.fixture';

test.describe('Verify hover effect for users cards', () => {
  test('Hover on the first users card', async ({ pm }) => {
    await pm.hoverPage.openHoverPage();
    await pm.hoverPage.hoverTheElement();
  });

  test('Redirect to the users profile after hover', async ({ pm }) => {
    await pm.hoverPage.openHoverPage();
    await pm.hoverPage.redirectToTheProfile();
  });
});
