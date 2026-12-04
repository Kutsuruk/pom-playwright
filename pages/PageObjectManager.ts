import { Page } from '@playwright/test';
import { SecurePage } from './SecurePage';
import { LoginPage } from './LoginPage';
import { CheckboxesPage } from './CheckboxesPage';
import { AddRemovePage } from './AddRemovePage';
import { LargeFormPage } from './LargeFormPage';
import { StatusCodesPage } from './StatusCodesPage';
import { HoverPage } from './HoversPage';

export default class PageObjectManager {
  constructor(private readonly page: Page) {}

  private _login?: LoginPage;
  private _secure?: SecurePage;
  private _checkboxes?: CheckboxesPage;
  private _addremove?: AddRemovePage;
  private _largeform?: LargeFormPage;
  private _status?: StatusCodesPage;
  private _hover?: HoverPage;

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

  get largeFormPage(): LargeFormPage {
    return (this._largeform ??= new LargeFormPage(this.page));
  }

  get statusCodesPage(): StatusCodesPage {
    return (this._status ??= new StatusCodesPage(this.page));
  }

  get hoverPage(): HoverPage {
    return (this._hover ??= new HoverPage(this.page));
  }
}
