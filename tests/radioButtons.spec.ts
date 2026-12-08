import { expect, test } from '../fixtures/pom.fixture';

test.describe('Radio buttons', () => {
  test('Select color and sport and verify the selection summary', async ({ pm }) => {
    await pm.radioButtonsPage.openRadioButtonsPage();
    await expect(pm.radioButtonsPage.blueColorRadio).toBeChecked();
    await expect(pm.radioButtonsPage.unavailableHockeyRadio).toBeDisabled();

    await pm.radioButtonsPage.selectRedColor();
    await pm.radioButtonsPage.selectTennisSport();

    await expect(pm.radioButtonsPage.redColorRadio).toBeChecked();
    await expect(pm.radioButtonsPage.blueColorRadio).not.toBeChecked();
    await expect(pm.radioButtonsPage.tennisSportRadio).toBeChecked();
    await expect(pm.radioButtonsPage.resultText).toHaveText('Color: red, Sport: tennis');
  });
});
