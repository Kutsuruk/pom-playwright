import { Page } from '@playwright/test';
import { SecurePage } from './SecurePage';
import { LoginPage } from './LoginPage';
import { CheckboxesPage } from './CheckboxesPage';
import { AddRemovePage } from './AddRemovePage';

export default class ManagePage {
  constructor(private readonly page: Page) {}

  private _login?: LoginPage;
  private _secure?: SecurePage;
  private _checkboxes?: CheckboxesPage;
  private _addremove?: AddRemovePage;

  get loginPage(): LoginPage {
    if (!this._login) {
      this._login = new LoginPage(this.page);
    }

    return this._login;
  }

  get securePage(): SecurePage {
    return (this._secure ??= new SecurePage(this.page));
  }

  get checkboxesPage(): CheckboxesPage {
    return (this._checkboxes ??= new CheckboxesPage(this.page));
  }

  get addRemovePage(): AddRemovePage {
    return (this._addremove ??= new AddRemovePage(this.page));
  }
}
