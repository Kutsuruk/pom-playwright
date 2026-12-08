import { BasePage } from './BasePage';
import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.page.getByLabel('username');
    this.passwordField = this.page.getByLabel('password');
    this.loginButton = this.page.getByRole('button', { name: 'Login' });
    this.errorMessage = this.page.locator('#flash');
  }

  async openLoginPage() {
    await this.goToUrl('/login');
  }

  async userLogin(username: string, password: string) {
    await this.basePageFill(this.usernameInput, username);
    await this.basePageFill(this.passwordField, password);
    await this.basePageClick(this.loginButton);
  }

  async failedUserLogin(expectedMessage: string) {
    await this.basePageExpectedVisible(this.errorMessage);
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  async assertLoginFormVisible() {
    await this.basePageExpectedVisible(this.loginButton);
  }
}
