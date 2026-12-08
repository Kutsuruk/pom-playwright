import { expect, test } from '../fixtures/pom.fixture';

test.describe('Add and remove element flow', () => {
  test('Add a new element on the page', async ({ pm }) => {
    await pm.addRemovePage.openAddRemovePage();
    await pm.addRemovePage.addElement();
    await expect(pm.addRemovePage.deleteButtons).toHaveCount(1);
  });

  test('Delete the last element from the page', async ({ pm }) => {
    await pm.addRemovePage.openAddRemovePage();
    await pm.addRemovePage.addElement();
    await pm.addRemovePage.deleteElement();
    await expect(pm.addRemovePage.deleteButtons).toHaveCount(0);
  });

  test('Remove one of several elements and then remove the rest', async ({ pm }) => {
    await pm.addRemovePage.openAddRemovePage();

    for (let index = 0; index < 3; index++) {
      await pm.addRemovePage.addElement();
    }
    await expect(pm.addRemovePage.deleteButtons).toHaveCount(3);

    await pm.addRemovePage.deleteElement();
    await expect(pm.addRemovePage.deleteButtons).toHaveCount(2);

    await pm.addRemovePage.deleteElement();
    await pm.addRemovePage.deleteElement();
    await expect(pm.addRemovePage.deleteButtons).toHaveCount(0);
  });
});
