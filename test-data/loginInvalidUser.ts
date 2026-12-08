import 'dotenv';

export const invalidUser = {
  username: process.env.FAILED_TEST_USER ?? 'placeholderUser',
  password: process.env.FAILED_TEST_PASS ?? 'placehilderPass',
};
