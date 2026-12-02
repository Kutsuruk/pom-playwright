import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LargeFormPage extends BasePage {
  async openLargeFormPage() {
    await this.goToUrl('/large_form');
  }

  async fillAccountSection(firstname: string, lastname: string, email: string, password: string) {
    await this.basePageFill(this.page.getByLabel('First name'), firstname);
    await this.basePageFill(this.page.getByLabel('Last name'), lastname);
    await this.basePageFill(this.page.locator('input[name="email"]'), email);
    await this.basePageFill(this.page.locator('input[name="password"]'), password);
  }

  async fillDetailsSection(
    birthday: string,
    age: number,
    country: string,
    language: string,
    about: string,
  ) {
    await this.basePageFill(this.page.getByLabel('Birthday'), birthday);
    await this.basePageFill(this.page.locator('input[name="age"]'), age);
    await this.page.getByRole('combobox', { name: 'Country' }).selectOption({ label: country });
    await this.page.locator('select[name="languages[]"]').selectOption({ label: language });
    await this.basePageFill(this.page.getByLabel('About you'), about);
  }

  async fillPreferencesSection() {
    const experience = 4;
    const slider = this.page.locator('#experience');

    await slider.focus();
    await slider.press('Home');

    for (let i = 0; i < experience; i++) {
      await slider.press('ArrowRight');
    }

    await this.page.locator('input[name="contact"][value="email"]').check();
    await this.page.locator('input[name="interests[]"][value="testing"]').check();
    await expect(slider).toHaveValue(String(experience));
    await this.basePageFill(this.page.locator('input[name="color"]'), '#0099ff');
  }

  async fillTermsSectionAndSubmit() {
    await this.page.getByRole('checkbox', { name: 'I accept the terms' }).check();
    await this.basePageClick(this.page.getByRole('button', { name: 'Submit' }));
  }
}
