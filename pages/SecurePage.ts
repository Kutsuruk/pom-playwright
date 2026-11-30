import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class SecurePage extends BasePage {
  async assertSuccess() {
    const successBanner = this.page.locator('#flash');
    await this.basePageExpectedVisible(successBanner);
    await expect(successBanner).toContainText('You logged into a secure area!');
  }

  async logout() {
    await this.basePageClick(this.page.getByRole('button', { name: 'Logout' }));
    await this.page.waitForURL('/login');
  }
}
