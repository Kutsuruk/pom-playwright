import { BasePage } from './BasePage';
import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

export class CheckboxesPage extends BasePage {
  protected readonly form: Locator;
  protected readonly firstCheckbox: Locator;
  protected readonly secondCheckbox: Locator;

  constructor(page: Page) {
    super(page);

    this.firstCheckbox = this.page.getByRole('checkbox', { name: 'checkbox 1' });
    this.secondCheckbox = this.page.getByRole('checkbox', { name: 'checkbox 2' });
    this.form = this.page.locator('#checkboxes');
  }

  async openCheckboxesPage(): Promise<void> {
    await this.goToUrl('/checkboxes');
    await this.basePageExpectedVisible(this.form);
  }

  async checkFirstCheckbox() {
    await this.firstCheckbox.check();
    await expect(this.firstCheckbox).toBeChecked();
  }

  async uncheckFirstCheckbox() {
    await this.firstCheckbox.uncheck();
  }

  async checkSecondCheckbox() {
    await this.secondCheckbox.check();
    await expect(this.secondCheckbox).toBeChecked();
  }

  async uncheckSecondCheckbox() {
    await this.secondCheckbox.uncheck();
  }
}
