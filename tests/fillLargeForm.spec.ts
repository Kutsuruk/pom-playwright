import { expect, test } from '@playwright/test';
import ManagePage from '../pages/ManagePage';

test.describe('Fill all fields and submit Large Form', () => {
  let mp: ManagePage;

  test.beforeEach(async ({ page }) => {
    mp = new ManagePage(page);
    await mp.largeFormPage.openLargeFormPage();
  });

  test('Fill all fields and submit the form', async ({ page }) => {
    await mp.largeFormPage.fillAccountSection('John', 'Doe', 'johndoe@test.com', 'Strongpassword!');
    await mp.largeFormPage.fillDetailsSection(
      '2001-10-19',
      25,
      'Germany',
      'English',
      'I learn Playwright',
    );

    const experience = 5;
    const color = '#0099ff';

    await mp.largeFormPage.fillPreferencesSection(experience, color);
    await expect(mp.largeFormPage.firstNameInput).toHaveValue('John');
    await expect(mp.largeFormPage.lastNameInput).toHaveValue('Doe');
    await expect(mp.largeFormPage.emailInput).toHaveValue('johndoe@test.com');
    await expect(mp.largeFormPage.countrySelect).toHaveValue('de');
    await expect(mp.largeFormPage.languageSelect).toHaveValues(['English']);
    await expect(mp.largeFormPage.experienceSlider).toHaveValue(String(experience));

    const submission = page.waitForResponse(
      (response) =>
        response.url().endsWith('/large_form') && response.request().method() === 'POST',
    );
    await mp.largeFormPage.fillTermsSectionAndSubmit();
    expect((await submission).status()).toBe(200);
  });
});
