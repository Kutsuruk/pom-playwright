import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HoverPage extends BasePage {
  private readonly userCard: Locator;
  private readonly userAvatar: Locator;
  private readonly profileLink: Locator;
  private readonly profileHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.userCard = this.page.locator('.figure').first();
    this.userAvatar = this.userCard.getByRole('img', { name: 'User Avatar' });
    this.profileLink = this.userCard.getByRole('link', { name: 'View profile' });
    this.profileHeading = this.page.getByRole('heading', { name: 'Not Found' });
  }

  async openHoverPage() {
    await this.goToUrl('/hovers');
  }

  async hoverTheElement() {
    await this.userAvatar.hover();
    await this.basePageExpectedVisible(this.profileLink);
  }

  async redirectToTheProfile() {
    await this.hoverTheElement();
    await this.basePageClick(this.profileLink);
    await this.basePageExpectedVisible(this.profileHeading);
    await expect(this.page).toHaveURL('/users/1');
  }
}
