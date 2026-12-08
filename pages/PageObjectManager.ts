import { Page } from '@playwright/test';
import { SecurePage } from './SecurePage';
import { LoginPage } from './LoginPage';
import { CheckboxesPage } from './CheckboxesPage';
import { AddRemovePage } from './AddRemovePage';
import { LargeFormPage } from './LargeFormPage';
import { StatusCodesPage } from './StatusCodesPage';
import { HoverPage } from './HoversPage';
import { DropdownPage } from './DropdownPage';
import { InputsPage } from './InputsPage';
import { RadioButtonsPage } from './RadioButtonsPage';
import { DynamicControlsPage } from './DynamicControlsPage';
import { DynamicLoadingPage } from './DynamicLoadingPage';
import { NotificationMessagePage } from './NotificationMessagePage';

export default class PageObjectManager {
  constructor(private readonly page: Page) {}

  private _login?: LoginPage;
  private _secure?: SecurePage;
  private _checkboxes?: CheckboxesPage;
  private _addremove?: AddRemovePage;
  private _largeform?: LargeFormPage;
  private _status?: StatusCodesPage;
  private _hover?: HoverPage;
  private _dropdown?: DropdownPage;
  private _inputs?: InputsPage;
  private _radioButtons?: RadioButtonsPage;
  private _dynamicControls?: DynamicControlsPage;
  private _dynamicLoading?: DynamicLoadingPage;
  private _notificationMessage?: NotificationMessagePage;

  get checkboxesPage(): CheckboxesPage {
    return (this._checkboxes ??= new CheckboxesPage(this.page));
  }

  get loginPage(): LoginPage {
    if (!this._login) {
      this._login = new LoginPage(this.page);
    }

    return this._login;
  }

  get securePage(): SecurePage {
    return (this._secure ??= new SecurePage(this.page));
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

  get dropdownPage(): DropdownPage {
    return (this._dropdown ??= new DropdownPage(this.page));
  }

  get inputsPage(): InputsPage {
    return (this._inputs ??= new InputsPage(this.page));
  }

  get radioButtonsPage(): RadioButtonsPage {
    return (this._radioButtons ??= new RadioButtonsPage(this.page));
  }

  get dynamicControlsPage(): DynamicControlsPage {
    return (this._dynamicControls ??= new DynamicControlsPage(this.page));
  }

  get dynamicLoadingPage(): DynamicLoadingPage {
    return (this._dynamicLoading ??= new DynamicLoadingPage(this.page));
  }

  get notificationMessagePage(): NotificationMessagePage {
    return (this._notificationMessage ??= new NotificationMessagePage(this.page));
  }
}
