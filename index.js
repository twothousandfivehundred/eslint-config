// require('eslint-plugin-prettier');
// require('eslint-config-airbnb');
// require('eslint-plugin-simple-import-sort');
// require('eslint-plugin-jest');
// require('@typescript-eslint');
// require('eslint-plugin-react');
// require('eslint-plugin-react-hooks');
// require('eslint-plugin-jsx-a11y');

module.exports = {
  extends: [
    './config/base.js',
    './config/imports.js',
    './config/typescript.js',
    './config/view.js',
    './config/testing.js',
    './config/overrides.js',
  ],
};
