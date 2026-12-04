import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AddRemovePage extends BasePage {
  private readonly elementBlock: Locator;
  private readonly addElementButton: Locator;
  private readonly deleteElementButton: Locator;

  constructor(page: Page) {
    super(page);

    this.elementBlock = this.page.locator('#elements');
    this.deleteElementButton = this.page.getByRole('button', { name: 'Delete' });
    this.addElementButton = this.page.getByRole('button', { name: 'Add Element' });
  }

  async openAddRemovePage() {
    await this.goToUrl('/add_remove_elements/');
  }

  async addElement() {
    await this.basePageClick(this.addElementButton);
  }

  async deleteElement() {
    await this.basePageClick(this.deleteElementButton);
    await expect(this.elementBlock).toBeEmpty();
  }
}
