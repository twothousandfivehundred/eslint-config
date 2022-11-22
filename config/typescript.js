require('@typescript-eslint');

module.exports = {
  extends: ['plugin:@typescript-eslint/recommended'],
  plugins: ['@typescript-eslint'],
  parser: '@typescript-eslint',
  rules: {
    // Cross Platform Dev
    '@typescript-eslint/no-shadow': ['error'],
    '@typescript-eslint/no-unused-vars': [
      'error',
      { varsIgnorepattern: '^_', ignoreRestSiblings: true },
    ],
  },
};
