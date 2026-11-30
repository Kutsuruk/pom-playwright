import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class LoginPage extends BasePage {
  async openLoginPage() {
    await this.goToUrl('/login');
  }

  async userLogin(username: string, password: string) {
    await this.basePageFill(this.page.getByLabel('username'), username);
    await this.basePageFill(this.page.getByLabel('password'), password);
    await this.basePageClick(this.page.getByRole('button', { name: 'Login' }));
  }

  async failedUserLogin() {
    await this.basePageClick(this.page.getByRole('button', { name: 'Login' }));
    await this.basePageExpectedVisible(this.page.locator('#flash'));
    await expect(this.page.locator('#flash')).toContainText('Your username is invalid!');
  }
}
