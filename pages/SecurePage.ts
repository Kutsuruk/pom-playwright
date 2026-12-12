import { BasePage } from './BasePage';
import { expect, Locator, Page } from '@playwright/test';

export class SecurePage extends BasePage {
  private readonly successMessage: Locator;
  private readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.successMessage = this.page.locator('#flash');
    this.logoutButton = this.page.getByRole('link', { name: 'Logout' });
  }

  async openSecurePage() {
    await this.goToUrl('/secure');
  }

  async assertSecurePageVisible() {
    await this.basePageExpectedVisible(this.logoutButton);
  }

  async assertSuccess() {
    await this.basePageExpectedVisible(this.successMessage);
    await expect(this.successMessage).toContainText('You logged into a secure area!');
  }

  async logout() {
    await this.basePageClick(this.logoutButton);
    await this.page.waitForURL('**/login');
  }
}
