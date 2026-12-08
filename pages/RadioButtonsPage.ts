import { BasePage } from './BasePage';
import type { Locator, Page } from '@playwright/test';

export class RadioButtonsPage extends BasePage {
  private readonly redRadio: Locator;
  private readonly blueRadio: Locator;
  private readonly tennisRadio: Locator;
  private readonly hockeyRadio: Locator;
  private readonly result: Locator;

  constructor(page: Page) {
    super(page);
    this.redRadio = this.page.getByLabel('Red');
    this.blueRadio = this.page.getByLabel('Blue');
    this.tennisRadio = this.page.locator('input[name="sport"][value="tennis"]');
    this.hockeyRadio = this.page.locator('input[name="sport"][value="hockey"]');
    this.result = this.page.locator('#result');
  }

  get redColorRadio(): Locator {
    return this.redRadio;
  }

  get blueColorRadio(): Locator {
    return this.blueRadio;
  }

  get tennisSportRadio(): Locator {
    return this.tennisRadio;
  }

  get unavailableHockeyRadio(): Locator {
    return this.hockeyRadio;
  }

  get resultText(): Locator {
    return this.result;
  }

  async openRadioButtonsPage() {
    await this.goToUrl('/radio_buttons');
  }

  async selectRedColor() {
    await this.redRadio.check();
  }

  async selectTennisSport() {
    await this.tennisRadio.check();
  }
}
