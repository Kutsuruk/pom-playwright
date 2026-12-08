import { expect, test } from '../fixtures/pom.fixture';

test.describe('Fill all fields and submit Large Form', () => {
  test('Fill all fields and submit the form', async ({ page, pm, largeFormData }) => {
    await pm.largeFormPage.openLargeFormPage();
    await pm.largeFormPage.fillAccountSection(
      largeFormData.accountSection.firstname,
      largeFormData.accountSection.lastname,
      largeFormData.accountSection.email,
      largeFormData.accountSection.password,
    );
    await pm.largeFormPage.fillDetailsSection(
      largeFormData.detailsSection.birthday,
      largeFormData.detailsSection.age,
      largeFormData.detailsSection.country,
      largeFormData.detailsSection.language,
      largeFormData.detailsSection.about,
    );

    await pm.largeFormPage.fillPreferencesSection(
      largeFormData.preferencesSection.experience,
      largeFormData.preferencesSection.colorRgb,
    );
    await expect(pm.largeFormPage.firstNameInput).toHaveValue(
      largeFormData.accountSection.firstname,
    );
    await expect(pm.largeFormPage.lastNameInput).toHaveValue(largeFormData.accountSection.lastname);
    await expect(pm.largeFormPage.emailInput).toHaveValue(largeFormData.accountSection.email);
    await expect(pm.largeFormPage.countrySelect).toHaveValue(largeFormData.detailsSection.country);
    await expect(pm.largeFormPage.languageSelect).toHaveValues(
      largeFormData.detailsSection.language,
    );
    await expect(pm.largeFormPage.experienceSlider).toHaveValue(
      String(largeFormData.preferencesSection.experience),
    );

    const submission = page.waitForResponse(
      (response) =>
        response.url().endsWith('/large_form') && response.request().method() === 'POST',
    );
    await pm.largeFormPage.fillTermsSectionAndSubmit();
    expect((await submission).status()).toBe(200);
  });

  test('Select multiple languages', async ({ pm }) => {
    await pm.largeFormPage.openLargeFormPage();
    await pm.largeFormPage.selectLanguages(['English', 'German']);
    await expect(pm.largeFormPage.languageSelect).toHaveValues(['English', 'German']);
  });

  test('Reject a malformed email address using browser validation', async ({ page, pm }) => {
    await pm.largeFormPage.openLargeFormPage();
    await pm.largeFormPage.emailInput.fill('not-an-email');
    await pm.largeFormPage.submitForm();

    await expect(page.locator('input:invalid')).toHaveCount(1);
    await expect(pm.largeFormPage.emailInput).toHaveValue('not-an-email');
    await expect(page).toHaveURL(/\/large_form\/?$/);
  });
});
