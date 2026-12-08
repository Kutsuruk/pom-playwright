import { BasePage } from './BasePage';
import type { Locator, Page } from '@playwright/test';

export class DropdownPage extends BasePage {
  private readonly dropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.dropdown = this.page.locator('#dropdown');
  }

  get dropdownSelect(): Locator {
    return this.dropdown;
  }

  async openDropdownPage() {
    await this.goToUrl('/dropdown');
  }

  async selectOption(value: string) {
    await this.dropdown.selectOption(value);
  }
}
