import { BasePage } from './BasePage';
import type { Locator, Page } from '@playwright/test';

export class DynamicLoadingPage extends BasePage {
  private readonly startButton: Locator;
  private readonly finishMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.startButton = this.page.getByRole('button', { name: 'Start' });
    this.finishMessage = this.page.getByRole('heading', { name: 'Hello World!' });
  }

  get completionMessage(): Locator {
    return this.finishMessage;
  }

  async openExample(exampleNumber: 1 | 2) {
    await this.goToUrl(`/dynamic_loading/${exampleNumber}`);
  }

  async startLoading() {
    await this.basePageClick(this.startButton);
  }
}
