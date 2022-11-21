require('eslint-plugin-simple-import-sort');

module.exports = {
  extends: [
    'plugin:react/recommended',
    'plugin:@typescript-eslint/recommended',

    'airbnb',
    'prettier',

    'plugin:jest/recommended',
    'plugin:jest/style',
  ],
  plugins: [
    '@typescript-eslint',
    'react',
    'prettier',
    'simple-import-sort',
    'jest',
  ],
  parser: '@typescript-eslint',
  env: {
    browser: true,
    es2021: true,
  },
  overrides: [],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    'simple-import-sort/exports': 'error',
    'simple-import-sort/imports': [
      'error',
      {
        groups: [
          [
            '^\\u0000[^.]',
            // Packages. `react`\`react-dom` packages come first.
            '^react(-dom)?$',
            '^prop-types',
            // Internal packages come last.
            '^\\w',
            '^@',
          ],
          [
            // aliases first
            '^[~]',
            '^fixtures',
            // Parent imports. Put `..` last.
            '^\\.\\.(?!/?$)',
            '^\\.\\./?$',
            // Other relative imports. Put same-folder imports and `.` last.
            '^\\./(?=.*/)(?!/?$)',
            '^\\.(?!/?$)',
            '^\\./?$',
            // With Side effect imports
            '^\\u0000\\.',
          ],
        ],
      },
    ],

    // Preference
    'import/prefer-default-export': 'off',
    'react/function-component-definition': 'off',
    'react/react-in-jsx-scope': 'off',
    'react/jsx-one-expression-per-line': 'off',

    // Anoying rules that slow dev
    'react/no-unused-prop-types': 'off',
    'no-unused-vars': 'off',

    // I know what i am doing
    'jsx-a11y/click-events-have-key-events': 'off',
    'jsx-a11y/no-static-element-interactions': 'off',

    // Cross Platform Dev
    'linebreak-style': 'off',

    indent: 'off',
    'prettier/prettier': [
      'error',
      {
        endOfLine: 'auto',
      },
    ],
  },
};
