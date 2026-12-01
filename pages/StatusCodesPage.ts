import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

const statusCodes = [200, 301, 404, 500] as const;

export class StatusCodesPage extends BasePage {
  async openStatusCodesPage() {
    await this.goToUrl('/status_codes');
  }

  async openStatusPage() {
    for (const [index, code] of statusCodes.entries()) {
      await this.basePageClick(this.page.getByRole('link', { name: String(code) }));
      await this.basePageExpectedVisible(this.page.getByText(`This page returned a ${code}`));
      await expect(this.page).toHaveURL(new RegExp(`/status_codes/${code}/?$`));

      if (index < statusCodes.length - 1) {
        await this.returnFromPage();
      }
    }
  }

  async returnFromPage() {
    await this.basePageClick(this.page.getByRole('link', { name: 'here' }));
  }
}
