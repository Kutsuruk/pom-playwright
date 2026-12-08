import { BasePage } from './BasePage';
import type { Locator, Page } from '@playwright/test';

export class NotificationMessagePage extends BasePage {
  private readonly notificationRegion: Locator;
  private readonly loadNewMessageLink: Locator;

  constructor(page: Page) {
    super(page);
    this.notificationRegion = this.page.getByRole('region', { name: 'Messages' });
    this.loadNewMessageLink = this.page.getByRole('link', { name: 'Click here' });
  }

  get notification(): Locator {
    return this.notificationRegion;
  }

  async openNotificationMessagePage() {
    await this.goToUrl('/notification_message');
  }

  async loadNewMessage() {
    await this.basePageClick(this.loadNewMessageLink);
  }
}
