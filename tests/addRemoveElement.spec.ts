import { expect, test } from '../fixtures/pom.fixture';

test.describe('Add and remove element flow', () => {
  test('Add a new element on the page', async ({ pm, page }) => {
    await pm.addRemovePage.openAddRemovePage();
    await pm.addRemovePage.addElement();
    await expect(page.locator('#elements').getByRole('button', { name: 'Delete' })).toBeVisible();
  });

  test('Delete element from the page', async ({ pm, page }) => {
    await pm.addRemovePage.openAddRemovePage();
    await pm.addRemovePage.addElement();
    await pm.addRemovePage.deleteElement();
    await expect(page.locator('#elements')).toBeEmpty();
  });
});
