import { test as setup } from '@playwright/test';
import path from 'path';
import PageObjectManager from './PageObjectManager';
import { validUser } from '../test-data/loginValidUser';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  const pm = new PageObjectManager(page);

  await pm.loginPage.openLoginPage();
  await pm.loginPage.userLogin(validUser.username, validUser.password);
  await pm.securePage.assertSuccess();
  await page.context().storageState({ path: authFile });
});
