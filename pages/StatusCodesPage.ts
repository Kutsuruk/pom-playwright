import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class StatusCodesPage extends BasePage {
  private statusLink(code: number) {
    return this.page.getByRole('link', { name: String(code) });
  }

  private pageText(code: number) {
    return this.page.getByText(`This page returned a ${code}`);
  }

  private readonly pageLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageLink = this.page.getByRole('link', { name: 'here' });
  }

  async openStatusCodesPage() {
    await this.goToUrl('/status_codes');
  }

  async openStatusPage(code: number) {
    await this.basePageClick(this.statusLink(code));
    await this.basePageExpectedVisible(this.pageText(code));
    await expect(this.page).toHaveURL(new RegExp(`/status_codes/${code}/?$`));
  }

  async returnFromPage() {
    await this.basePageClick(this.pageLink);
  }
}
