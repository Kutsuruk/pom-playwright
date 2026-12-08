import { LargeFormPage } from './../pages/LargeFormPage';
import { test as base, expect } from '@playwright/test';
import PageObjectManager from '../pages/PageObjectManager';
import { validUser } from '../test-data/loginValidUser';
import { invalidUser } from '../test-data/loginInvalidUser';
import { largeFormData } from '../test-data/largeFormData';

type MyFixture = {
  pm: PageObjectManager;
  validUser: { username: string; password: string };
  invalidUser: { username: string; password: string };
  largeFormData: {
    accountSection: {
      firstname: string;
      lastname: string;
      email: string;
      password: string;
    };
    detailsSection: {
      birthday: string;
      age: number;
      country: string;
      language: string[];
      about: string;
    };
    preferencesSection: {
      experience: number;
      colorRgb: string;
    };
  };
};

export const test = base.extend<MyFixture>({
  pm: async ({ page }, use) => {
    await use(new PageObjectManager(page));
  },

  validUser,
  invalidUser,
  largeFormData,
});

export { expect } from '@playwright/test';
