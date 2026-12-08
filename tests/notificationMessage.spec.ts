import { expect, test } from '../fixtures/pom.fixture';

test.describe('Notification message', () => {
  test('Load and display a new notification', async ({ pm, page }) => {
    await pm.notificationMessagePage.openNotificationMessagePage();
    await pm.notificationMessagePage.loadNewMessage();

    await expect(page).toHaveURL(/\/notification_message_rendered$/);
    await expect(pm.notificationMessagePage.notification).toContainText(
      /Action successful|Action unsuccesful, please try again/,
    );
  });
});
