import { expect, test } from '../fixtures/pom.fixture';

test.describe('Dropdown', () => {
  test('Select each available option', async ({ pm }) => {
    await pm.dropdownPage.openDropdownPage();
    await expect(pm.dropdownPage.dropdownSelect).toHaveValue('');

    await pm.dropdownPage.selectOption('1');
    await expect(pm.dropdownPage.dropdownSelect).toHaveValue('1');

    await pm.dropdownPage.selectOption('2');
    await expect(pm.dropdownPage.dropdownSelect).toHaveValue('2');
  });
});
