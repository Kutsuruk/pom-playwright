import { expect, test } from '../fixtures/pom.fixture';

test.describe('Number input', () => {
  test('Accept and retain numeric values', async ({ pm }) => {
    await pm.inputsPage.openInputsPage();

    await pm.inputsPage.fillNumberInput(42);
    await expect(pm.inputsPage.numberInputField).toHaveValue('42');

    await pm.inputsPage.fillNumberInput(0);
    await expect(pm.inputsPage.numberInputField).toHaveValue('0');
  });
});
