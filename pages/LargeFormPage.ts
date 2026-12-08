import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LargeFormPage extends BasePage {
  private readonly firstnameField: Locator;
  private readonly lastnameField: Locator;
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly birthdayField: Locator;
  private readonly ageField: Locator;
  private readonly countrySelector: Locator;
  private readonly languageSelector: Locator;
  private readonly aboutField: Locator;
  private readonly slider: Locator;
  private readonly emailContactRadio: Locator;
  private readonly interestsCheck: Locator;
  private readonly colorPicker: Locator;
  private readonly termsCheck: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);

    this.firstnameField = this.page.getByLabel('First name');
    this.lastnameField = this.page.getByLabel('Last name');
    this.emailField = this.page.locator('input[name="email"]');
    this.passwordField = this.page.locator('input[name="password"]');
    this.birthdayField = this.page.getByLabel('Birthday');
    this.ageField = this.page.locator('input[name="age"]');
    this.countrySelector = this.page.getByRole('combobox', { name: 'Country' });
    this.languageSelector = this.page.locator('select[name="languages[]"]');
    this.aboutField = this.page.getByLabel('About you');
    this.slider = this.page.locator('#experience');
    this.emailContactRadio = this.page.locator('input[name="contact"][value="email"]');
    this.interestsCheck = this.page.locator('input[name="interests[]"][value="testing"]');
    this.colorPicker = this.page.locator('input[name="color"]');
    this.termsCheck = this.page.getByRole('checkbox', { name: 'I accept the terms' });
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });
  }

  get firstNameInput(): Locator {
    return this.firstnameField;
  }
  get lastNameInput(): Locator {
    return this.lastnameField;
  }
  get emailInput(): Locator {
    return this.emailField;
  }
  get countrySelect(): Locator {
    return this.countrySelector;
  }
  get languageSelect(): Locator {
    return this.languageSelector;
  }
  get experienceSlider(): Locator {
    return this.slider;
  }

  async selectLanguages(languages: string[]) {
    await this.languageSelector.selectOption(languages);
  }

  async openLargeFormPage() {
    await this.goToUrl('/large_form');
  }

  async fillAccountSection(firstname: string, lastname: string, email: string, password: string) {
    await this.basePageFill(this.firstnameField, firstname);
    await this.basePageFill(this.lastnameField, lastname);
    await this.basePageFill(this.emailField, email);
    await this.basePageFill(this.passwordField, password);
  }

  async fillDetailsSection(
    birthday: string,
    age: number,
    country: string,
    language: string[],
    about: string,
  ) {
    await this.basePageFill(this.birthdayField, birthday);
    await this.basePageFill(this.ageField, age);
    await this.countrySelector.selectOption(country);
    await this.selectLanguages(language);
    await this.basePageFill(this.aboutField, about);
  }

  async fillPreferencesSection(experience: number, colorRgb: string) {
    await this.slider.focus();
    await this.slider.press('Home');

    for (let i = 0; i < experience; i++) {
      await this.slider.press('ArrowRight');
    }

    await this.emailContactRadio.check();
    await this.interestsCheck.check();
    await expect(this.slider).toHaveValue(String(experience));
    await this.basePageFill(this.colorPicker, colorRgb);
  }

  async fillTermsSectionAndSubmit() {
    await this.termsCheck.check();
    await this.submitForm();
  }

  async submitForm() {
    await this.basePageClick(this.submitButton);
  }
}
