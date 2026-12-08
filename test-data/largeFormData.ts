import 'dotenv';

export const largeFormData = {
  accountSection: {
    firstname: process.env.LARGE_FORM_FIRSTNAME ?? 'John',
    lastname: process.env.LARGE_FORM_LASTNAME ?? 'Doe',
    email: process.env.LARGE_FORM_EMAIL ?? 'johndoe@test.com',
    password: process.env.LARGE_FORM_PASSWORD ?? 'Strongpassword!',
  },
  detailsSection: {
    birthday: process.env.LARGE_FORM_BIRTHDAY ?? '2001-10-19',
    age: Number(process.env.LARGE_FORM_AGE ?? 25),
    country: process.env.LARGE_FORM_COUNTRY ?? 'de',
    language: (process.env.LARGE_FORM_LANGUAGE ?? 'English')
      .split(',')
      .map((value) => value.trim()),
    about: process.env.LARGE_FORM_ABOUT ?? 'I learn Playwright',
  },
  preferencesSection: {
    experience: Number(process.env.LARGE_FORM_EXPERIENCE ?? 5),
    colorRgb: process.env.LARGE_FORM_COLOR_RGB ?? '#0099ff',
  },
};
