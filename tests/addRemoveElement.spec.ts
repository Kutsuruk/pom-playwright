import { expect, test } from '@playwright/test';
import ManagePage from '../pages/ManagePage';

test.describe('Add and remove element flow', () => {
  let mp: ManagePage;

  test.beforeEach(async ({ page }) => {
    mp = new ManagePage(page);
    await mp.addRemovePage.openAddRemovePage();
  });

  test('Add a new element on the page', async ({ page }) => {
    await mp.addRemovePage.addElement();
    await expect(page.locator('#elements').getByRole('button', { name: 'Delete' })).toBeVisible();
  });

  test('Delete element from the page', async ({ page }) => {
    await mp.addRemovePage.addElement();
    await mp.addRemovePage.deleteElement();
    await expect(page.locator('#elements')).toBeEmpty();
  });
});
