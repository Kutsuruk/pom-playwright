import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HoverPage extends BasePage {
  private readonly profileHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.profileHeading = this.page.getByRole('heading', { name: 'Not Found' });
  }

  private userCard(username: string): Locator {
    return this.page.locator('.figure').filter({ hasText: `name: ${username}` });
  }

  private profileLink(username: string): Locator {
    return this.userCard(username).getByRole('link', { name: 'View profile' });
  }

  async openHoverPage() {
    await this.goToUrl('/hovers');
  }

  async hoverTheElement(username = 'user1') {
    const userCard = this.userCard(username);
    await userCard.getByRole('img', { name: 'User Avatar' }).hover();
    await this.basePageExpectedVisible(this.profileLink(username));
  }

  async assertProfileLink(username: string, expectedPath: string) {
    await this.hoverTheElement(username);
    await expect(this.profileLink(username)).toHaveAttribute('href', expectedPath);
  }

  async redirectToTheProfile() {
    await this.hoverTheElement();
    await this.basePageClick(this.profileLink('user1'));
    await this.basePageExpectedVisible(this.profileHeading);
    await expect(this.page).toHaveURL('/users/1');
  }
}
