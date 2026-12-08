import { BasePage } from './BasePage';
import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

export class CheckboxesPage extends BasePage {
  protected readonly form: Locator;
  protected readonly firstCheckbox: Locator;
  protected readonly secondCheckbox: Locator;

  constructor(page: Page) {
    super(page);

    this.form = this.page.locator('#checkboxes');
    this.firstCheckbox = this.form.getByRole('checkbox').first();
    this.secondCheckbox = this.form.getByRole('checkbox').last();
  }

  async openCheckboxesPage(): Promise<void> {
    await this.goToUrl('/checkboxes');
    await this.basePageExpectedVisible(this.form);
  }

  get firstCheckboxInput(): Locator {
    return this.firstCheckbox;
  }

  get secondCheckboxInput(): Locator {
    return this.secondCheckbox;
  }

  async checkFirstCheckbox() {
    await this.firstCheckbox.check();
    await expect(this.firstCheckbox).toBeChecked();
  }

  async uncheckFirstCheckbox() {
    await this.firstCheckbox.uncheck();
    await expect(this.firstCheckbox).not.toBeChecked();
  }

  async checkSecondCheckbox() {
    await this.secondCheckbox.check();
    await expect(this.secondCheckbox).toBeChecked();
  }

  async uncheckSecondCheckbox() {
    await this.secondCheckbox.uncheck();
    await expect(this.secondCheckbox).not.toBeChecked();
  }
}
