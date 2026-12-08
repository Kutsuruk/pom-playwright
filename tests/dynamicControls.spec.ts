import { expect, test } from '../fixtures/pom.fixture';

test.describe('Dynamic controls', () => {
  test('Remove and add a checkbox', async ({ pm }) => {
    await pm.dynamicControlsPage.openDynamicControlsPage();
    await expect(pm.dynamicControlsPage.checkboxInput).toBeVisible();

    await pm.dynamicControlsPage.clickCheckboxAction();
    await expect(pm.dynamicControlsPage.checkboxInput).toHaveCount(0);
    await expect(pm.dynamicControlsPage.checkboxStatusMessage).toHaveText("It's gone!");
    await expect(pm.dynamicControlsPage.checkboxActionButton).toHaveText('Add');

    await pm.dynamicControlsPage.clickCheckboxAction();
    await expect(pm.dynamicControlsPage.checkboxInput).toBeVisible();
    await expect(pm.dynamicControlsPage.checkboxStatusMessage).toHaveText("It's back!");
    await expect(pm.dynamicControlsPage.checkboxActionButton).toHaveText('Remove');
  });

  test('Enable and disable the text input', async ({ pm }) => {
    await pm.dynamicControlsPage.openDynamicControlsPage();
    await expect(pm.dynamicControlsPage.textInputField).toBeDisabled();

    await pm.dynamicControlsPage.clickInputAction();
    await expect(pm.dynamicControlsPage.textInputField).toBeEnabled();
    await expect(pm.dynamicControlsPage.inputStatusMessage).toHaveText("It's enabled!");
    await expect(pm.dynamicControlsPage.inputActionButton).toHaveText('Disable');

    await pm.dynamicControlsPage.clickInputAction();
    await expect(pm.dynamicControlsPage.textInputField).toBeDisabled();
    await expect(pm.dynamicControlsPage.inputStatusMessage).toHaveText("It's disabled!");
    await expect(pm.dynamicControlsPage.inputActionButton).toHaveText('Enable');
  });
});
