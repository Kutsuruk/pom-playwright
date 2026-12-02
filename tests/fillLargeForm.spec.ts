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
    await mp.largeFormPage.fillPreferencesSection();

    await expect(page.locator('#first-name')).toHaveValue('John');
    await expect(page.locator('#last-name')).toHaveValue('Doe');
    await expect(page.locator('input[name="email"]')).toHaveValue('johndoe@test.com');
    await expect(page.locator('select[name="country"]')).toHaveValue('de');
    await expect(page.locator('select[name="languages[]"]')).toHaveValues(['English']);
    await expect(page.locator('#experience')).toHaveValue('4');

    const submission = page.waitForResponse(
      (response) =>
        response.url().endsWith('/large_form') && response.request().method() === 'POST',
    );
    await mp.largeFormPage.fillTermsSectionAndSubmit();
    expect((await submission).status()).toBe(200);
  });
});
