import { expect, test } from '@playwright/test';
import ManagePage from '../pages/ManagePage';

test.describe('Fill all fields and submit Large Form', () => {
  let mp: ManagePage;

  test.beforeEach(async ({ page }) => {
    mp = new ManagePage(page);
    await mp.largeFormPage.openLargeFormPage();
  });

  test('Enter value for Account section', async ({ page }) => {
    await mp.largeFormPage.fillAccountSection('John', 'Doe', 'johndoe@test.com', 'Strongpassword!');
  });

  test('Enter value for Details section', async ({ page }) => {
    await mp.largeFormPage.fillDetailsSection(
      '2001-10-19',
      25,
      'Germany',
      'English',
      'I learn Playwright',
    );
  });

  test('Enter value for Preferences section', async ({ page }) => {
    await mp.largeFormPage.fillPreferencesSection();
  });

  test('Accept Terms and submit form', async ({ page }) => {
    await mp.largeFormPage.fillTermsSectionAndSubmit();
  });
});
