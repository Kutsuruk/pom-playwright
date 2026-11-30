import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected toLocator(selector: string | Locator): Locator {
    return typeof selector === 'string' ? this.page.locator(selector) : selector;
  }

  protected async goToUrl(path: string) {
    await this.page.goto(path);
  }

  protected async basePageClick(selector: string | Locator): Promise<void> {
    await this.toLocator(selector).click();
  }

  protected async basePageFill(selector: string | Locator, value: string): Promise<void> {
    await this.toLocator(selector).fill(value);
  }

  protected async basePageExpectedVisible(selector: string | Locator): Promise<void> {
    await expect(this.toLocator(selector)).toBeVisible();
  }
}
