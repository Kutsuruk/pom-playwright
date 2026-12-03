import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HoverPage extends BasePage {
  async openHoverPage() {
    await this.goToUrl('/hovers');
  }

  async hoverTheElement() {
    await this.page.getByRole('img', { name: 'User Avatar' }).first().hover();
    await this.basePageExpectedVisible(this.page.getByRole('link', { name: 'View profile' }));
  }

  async redirectToTheProfile() {
    await this.hoverTheElement();
    await this.basePageClick(this.page.getByRole('link', { name: 'View profile' }));
    await this.basePageExpectedVisible(this.page.getByRole('heading', { name: 'Not Found' }));
    await expect(this.page).toHaveURL('/users/1');
  }
}
