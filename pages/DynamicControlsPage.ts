import { BasePage } from './BasePage';
import type { Locator, Page } from '@playwright/test';

export class DynamicControlsPage extends BasePage {
  private readonly checkboxSection: Locator;
  private readonly checkbox: Locator;
  private readonly checkboxButton: Locator;
  private readonly checkboxMessage: Locator;
  private readonly inputSection: Locator;
  private readonly textInput: Locator;
  private readonly inputButton: Locator;
  private readonly inputMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.checkboxSection = this.page.locator('#checkbox-example');
    this.checkbox = this.checkboxSection.locator('input[type="checkbox"]');
    this.checkboxButton = this.checkboxSection.getByRole('button');
    this.checkboxMessage = this.checkboxSection.locator('#message');
    this.inputSection = this.page.locator('#input-example');
    this.textInput = this.inputSection.locator('input[type="text"]');
    this.inputButton = this.inputSection.getByRole('button');
    this.inputMessage = this.inputSection.locator('#message');
  }

  get checkboxInput(): Locator {
    return this.checkbox;
  }

  get checkboxActionButton(): Locator {
    return this.checkboxButton;
  }

  get checkboxStatusMessage(): Locator {
    return this.checkboxMessage;
  }

  get textInputField(): Locator {
    return this.textInput;
  }

  get inputActionButton(): Locator {
    return this.inputButton;
  }

  get inputStatusMessage(): Locator {
    return this.inputMessage;
  }

  async openDynamicControlsPage() {
    await this.goToUrl('/dynamic_controls');
  }

  async clickCheckboxAction() {
    await this.basePageClick(this.checkboxButton);
  }

  async clickInputAction() {
    await this.basePageClick(this.inputButton);
  }
}
