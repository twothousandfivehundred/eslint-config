module.exports = {
  extends: ['plugin:@typescript-eslint/recommended'],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    '@typescript-eslint/no-shadow': 'error',
    '@typescript-eslint/no-unused-vars': 'off',

    'import/no-unresolved': 'off',
    'import/extensions': ['error', { 'ts': 'never', 'tsx': 'never' }],

    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'error'
  },
};
