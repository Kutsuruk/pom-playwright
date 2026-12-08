import { BasePage } from './BasePage';
import type { Locator, Page } from '@playwright/test';

export class InputsPage extends BasePage {
  private readonly numberInput: Locator;

  constructor(page: Page) {
    super(page);
    this.numberInput = this.page.locator('input[type="number"]');
  }

  get numberInputField(): Locator {
    return this.numberInput;
  }

  async openInputsPage() {
    await this.goToUrl('/inputs');
  }

  async fillNumberInput(value: number) {
    await this.basePageFill(this.numberInput, value);
  }
}
