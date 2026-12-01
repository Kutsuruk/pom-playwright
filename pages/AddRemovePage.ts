import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AddRemovePage extends BasePage {
  async openAddRemovePage() {
    await this.goToUrl('/add_remove_elements/');
  }

  async addElement() {
    await this.basePageClick(this.page.getByRole('button', { name: 'Add Element' }));
  }

  async deleteElement() {
    await this.basePageClick(this.page.getByRole('button', { name: 'Delete' }));
    await expect(this.page.locator('#elements')).toBeEmpty();
  }
}
