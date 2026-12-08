import { test } from '../fixtures/pom.fixture';

test.describe('Verify hover effect for users cards', () => {
  test('Hover on the first users card', async ({ pm }) => {
    await pm.hoverPage.openHoverPage();
    await pm.hoverPage.hoverTheElement();
  });

  test('Reveal the correct profile link for every user card', async ({ pm }) => {
    await pm.hoverPage.openHoverPage();

    for (const user of [
      { username: 'user1', path: '/users/1' },
      { username: 'user2', path: '/users/2' },
      { username: 'user3', path: '/users/3' },
    ]) {
      await pm.hoverPage.assertProfileLink(user.username, user.path);
    }
  });

  test('Redirect to the users profile after hover', async ({ pm }) => {
    await pm.hoverPage.openHoverPage();
    await pm.hoverPage.redirectToTheProfile();
  });
});
