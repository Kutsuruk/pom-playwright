import { expect, test } from '../fixtures/pom.fixture';

test.describe('Checkboxes', () => {
  test('checkbox 1 can be checked and unchecked', async ({ pm }) => {
    await pm.checkboxesPage.openCheckboxesPage();
    await expect(pm.checkboxesPage.firstCheckboxInput).not.toBeChecked();

    await pm.checkboxesPage.checkFirstCheckbox();
    await expect(pm.checkboxesPage.firstCheckboxInput).toBeChecked();

    await pm.checkboxesPage.uncheckFirstCheckbox();
    await expect(pm.checkboxesPage.firstCheckboxInput).not.toBeChecked();
  });

  test('checkbox 2 can be unchecked and checked', async ({ pm }) => {
    await pm.checkboxesPage.openCheckboxesPage();
    await expect(pm.checkboxesPage.secondCheckboxInput).toBeChecked();

    await pm.checkboxesPage.uncheckSecondCheckbox();
    await expect(pm.checkboxesPage.secondCheckboxInput).not.toBeChecked();

    await pm.checkboxesPage.checkSecondCheckbox();
    await expect(pm.checkboxesPage.secondCheckboxInput).toBeChecked();
  });
});
