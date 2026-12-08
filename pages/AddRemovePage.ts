import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AddRemovePage extends BasePage {
  private readonly elementBlock: Locator;
  private readonly addElementButton: Locator;
  private readonly deleteElementButtons: Locator;

  constructor(page: Page) {
    super(page);

    this.elementBlock = this.page.locator('#elements');
    this.deleteElementButtons = this.elementBlock.getByRole('button', { name: 'Delete' });
    this.addElementButton = this.page.getByRole('button', { name: 'Add Element' });
  }

  get deleteButtons(): Locator {
    return this.deleteElementButtons;
  }

  async openAddRemovePage() {
    await this.goToUrl('/add_remove_elements/');
  }

  async addElement() {
    await this.basePageClick(this.addElementButton);
  }

  async deleteElement() {
    await this.basePageClick(this.deleteElementButtons.first());
  }
}
